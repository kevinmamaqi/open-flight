-- Optional. Production launches with the binding absent and the feature off.
CREATE TABLE IF NOT EXISTS maker_outcomes (
  day TEXT NOT NULL,
  family TEXT NOT NULL CHECK (family IN ('airplane','butterfly','object')),
  outcome TEXT NOT NULL CHECK (outcome IN ('printed','fold_unclear','launched','print_problem')),
  count INTEGER NOT NULL CHECK (count > 0),
  PRIMARY KEY (day,family,outcome)
);
