## Description

Simple example for running Node.js app in single docker container

## Requirements

- Docker

## Running the app
Make sure Docker is running on your local machine.
Create an image of working app 
```bash
$ npm run docker:build
```
Run the image in container 
```bash
$ npm run docker:run
```
Remove container
```bash
$ npm run docker:remove
```