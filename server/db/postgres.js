import { AsyncLocalStorage } from "node:async_hooks";
import pg from "pg";

pg.types.setTypeParser(20, Number);

function placeholders(sql) {
  let output = "";
  let parameter = 0;
  let quote = null;
  let lineComment = false;
  let blockComment = false;

  for (let i = 0; i < sql.length; i += 1) {
    const char = sql[i];
    const next = sql[i + 1];

    if (lineComment) {
      output += char;
      if (char === "\n") lineComment = false;
    } else if (blockComment) {
      output += char;
      if (char === "*" && next === "/") {
        output += next;
        i += 1;
        blockComment = false;
      }
    } else if (quote) {
      output += char;
      if (char === quote && next === quote) {
        output += next;
        i += 1;
      } else if (char === quote) {
        quote = null;
      }
    } else if (char === "'" || char === '"') {
      quote = char;
      output += char;
    } else if (char === "-" && next === "-") {
      lineComment = true;
      output += char + next;
      i += 1;
    } else if (char === "/" && next === "*") {
      blockComment = true;
      output += char + next;
      i += 1;
    } else if (char === "?") {
      parameter += 1;
      output += `$${parameter}`;
    } else {
      output += char;
    }
  }

  return output.replace(/\bIS\s+NOT\s+(\$\d+)/gi, "IS DISTINCT FROM $1");
}

function bind(sql, values) {
  if (
    Array.isArray(values) &&
    values.length === 1 &&
    values[0] &&
    typeof values[0] === "object" &&
    /@[A-Za-z_]\w*/.test(sql)
  ) {
    values = values[0];
  }
  if (Array.isArray(values) && values.length === 1 && values[0] && Object.keys(values[0]).length === 0 && !/[?@]/.test(sql)) {
    values = [];
  }
  if (Array.isArray(values)) return { sql: placeholders(sql), values };
  const indexes = new Map();
  const bound = [];
  const statement = sql.replace(/@([A-Za-z_]\w*)/g, (_match, name) => {
    if (!indexes.has(name)) {
      indexes.set(name, indexes.size + 1);
      bound.push(values[name]);
    }
    return `$${indexes.get(name)}`;
  });
  return { sql: statement, values: bound };
}

export function createPostgresDatabase(client) {
  const connection = client.pool || client;
  const transactions = new AsyncLocalStorage();
  const embedded = !client.pool && typeof client.transaction === "function";

  async function query(sql, values = []) {
    const active = transactions.getStore();
    const parameters = bind(sql, values);
    const executor = active || connection;
    return parameters.values.length ? executor.query(parameters.sql, parameters.values) : executor.query(parameters.sql);
  }

  function prepare(sql) {
    let pluck = false;
    let raw = false;

    async function execute(...values) {
      const result = await query(sql, values);
      if (raw) return result.rows.map((row) => Object.values(row));
      if (pluck) return result.rows.map((row) => Object.values(row)[0]);
      return result.rows;
    }

    return {
      async get(...values) {
        const result = await query(sql, values);
        const row = result.rows[0];
        if (raw && row) return Object.values(row);
        if (pluck && row) return Object.values(row)[0];
        return row;
      },
      all: execute,
      async run(...values) {
        const returning = embedded && /^\s*(INSERT|UPDATE|DELETE)\b/i.test(sql) && !/\bRETURNING\b/i.test(sql);
        const result = await query(returning ? `${sql} RETURNING 1` : sql, values);
        return { changes: embedded ? result.rows.length : (result.rowCount ?? result.rows.length) };
      },
      pluck() {
        pluck = true;
        return this;
      },
      raw() {
        raw = true;
        return this;
      },
    };
  }

  function transaction(callback) {
    return async (...args) => {
      if (embedded) {
        return client.transaction((tx) => transactions.run(tx, () => callback(...args)));
      }

      const tx = await connection.connect();
      try {
        await tx.query("BEGIN");
        const result = await transactions.run(tx, () => callback(...args));
        await tx.query("COMMIT");
        return result;
      } catch (error) {
        await tx.query("ROLLBACK");
        throw error;
      } finally {
        tx.release();
      }
    };
  }

  return {
    prepare,
    transaction,
    exec: (sql) => (embedded && !transactions.getStore() ? client.exec(sql) : query(sql)),
    close: () => (embedded ? client.close() : connection.end()),
  };
}
