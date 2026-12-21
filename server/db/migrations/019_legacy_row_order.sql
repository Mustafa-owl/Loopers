ALTER TABLE sessions ADD COLUMN session_no INTEGER;
UPDATE sessions SET session_no = rowid;
CREATE UNIQUE INDEX sessions_session_no ON sessions(session_no);
CREATE TRIGGER sessions_set_session_no
AFTER INSERT ON sessions
BEGIN
  UPDATE sessions SET session_no = NEW.rowid WHERE rowid = NEW.rowid;
END;

ALTER TABLE report_spots ADD COLUMN spot_no INTEGER;
UPDATE report_spots SET spot_no = rowid;
CREATE UNIQUE INDEX report_spots_spot_no ON report_spots(spot_no);
CREATE TRIGGER report_spots_set_spot_no
AFTER INSERT ON report_spots
BEGIN
  UPDATE report_spots SET spot_no = NEW.rowid WHERE rowid = NEW.rowid;
END;
