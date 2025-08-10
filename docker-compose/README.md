## Description

Simple example for running Node.js app using docker compose

## Requirements

- Docker

## Envs

Create `.env` with following values

```bash
APP_PORT=3000

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=user
DATABASE_PASSWORD=password
DATABASE_NAME=my-database
```

## Running the app

Make sure Docker is running on your local machine.
Run postgres db and the app itself in docker containers.
It builds images under the hood as well

```bash
$ npm run docker:up
```

Stop containers

```bash
$ npm run docker:down
```
