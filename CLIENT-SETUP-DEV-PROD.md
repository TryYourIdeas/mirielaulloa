- Copy the deploy-direct-prod.sh and the deploy-direct-prod-notes.sh to the project directory
- Copy the get-logs.sh, get-logs-test.sh and the project-config.json to the project directory
- update the project-config.json according to the project architecture.
- Add the package.json preversion, version and postversion scripts as in the example.
-   "version": "0.0.0", to the package.json

- on the very first commit set the production/tag
 git tag -a production/current -m "initial version"

