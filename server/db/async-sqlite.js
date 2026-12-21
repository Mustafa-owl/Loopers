import { AsyncLocalStorage } from "node:async_hooks";

export function createAsyncSqliteDatabase(db) {
  const transactions = new AsyncLocalStorage();
  let queued = Promise.resolve();

  function exclusive(operation) {
    const result = queued.then(operation, operation);
    queued = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  function execute(operation) {
    return transactions.getStore() ? Promise.resolve().then(operation) : exclusive(operation);
  }

  function prepare(sql) {
    const statement = db.prepare(sql);
    const prepared = {
      get(...values) {
        return execute(() => statement.get(...values));
      },
      all(...values) {
        return execute(() => statement.all(...values));
      },
      run(...values) {
        return execute(() => statement.run(...values));
      },
      pluck() {
        statement.pluck();
        return prepared;
      },
      raw() {
        statement.raw();
        return prepared;
      },
    };
    return prepared;
  }

  function transaction(callback) {
    return async (...args) => {
      if (transactions.getStore()) return callback(...args);
      return exclusive(async () => {
        db.exec("BEGIN");
        try {
          const result = await transactions.run(true, () => callback(...args));
          db.exec("COMMIT");
          return result;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      });
    };
  }

  return {
    prepare,
    transaction,
    exec(sql) {
      return execute(() => db.exec(sql));
    },
    async close() {
      await queued;
      db.close();
    },
  };
}
