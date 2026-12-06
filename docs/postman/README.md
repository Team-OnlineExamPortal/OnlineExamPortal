# Postman API collection

`OEP.postman_collection.json` (Collection v2.1) covers registration, login, RBAC, question bank, exam
scheduling, the attempt lifecycle, results and reports, with test scripts asserting the status codes
and the "no answer key leaked" rule.

Run against a local stack (`npm start`, then seed an administrator with `npm run seed:users --prefix server`):

```bash
npx newman run docs/postman/OEP.postman_collection.json --env-var adminEmail=<admin> --env-var adminPassword=<password> --export-json docs/postman/newman-result.json
```

**Status: collection authored; not executed.** No MongoDB was available when it was created, so
there is no Postman/Newman result yet. Run it once with the commands above and keep
`newman-result.json` here as the execution evidence. The same API behaviours are already covered by
the Jest suites and the deployed smoke/security probes in `docs/final-submission/evidence/`.
