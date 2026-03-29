const express = require("express");
const cors = require("cors");

const { v4: uuid, validate: isUuid } = require('uuid');

const app = express();

app.use(express.json());
app.use(cors());

const repositories = [];

app.get("/repositories", (request, response) => {

  return response.json(repositories);
});

app.post("/repositories", (request, response) => {
  const { title, url, techs } = request.body;

  const repository = {
    id: uuid(),
    title: title,
    url: url,
    techs: techs,
    likes: 0,
  }

  repositories.push(repository);

  return response.status(200).json(repository);
});

app.put("/repositories/:id", (request, response) => {
  const id = request.params.id;

  const { title, url, techs } = request.body;

  let repository = repositories.find(r => r.id == id) 

  if(!repository) {
    return response.status(400).send('Bad request.');
  }

  repository.title = title;
  repository.url = url;
  repository.techs = techs;

  return response.json(repository);
});

app.delete("/repositories/:id", (request, response) => {
  const id = request.params.id;

  const repository = repositories.findIndex(r => r.id == id);

  if(!repository?.id) {
    return response.status(400).send('Bad request.')
  }

  repositories.splice(repository, 1)

  return response.status(204).send();
});

app.post("/repositories/:id/like", (request, response) => {
  const id = request.params.id;

  repositories
    .filter(r => r.id == id)
    .map(r => r.likes += 1);
  
  return response.json(repositories);
});

module.exports = app;
