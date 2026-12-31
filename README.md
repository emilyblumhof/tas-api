# Task Management API

A small REST API for creating, reading, updating and deleting tasks. Built with NestJS (Express) and TypeScript.

Tasks are stored in memory, so they are cleared when the server restarts.

## Install and run

Requires Node.js 22 or newer.

```bash
npm install
npm run start
```

The API runs at http://localhost:3000.

## Swagger

Open http://localhost:3000/api/docs to see and try every endpoint.

## Endpoints

| Method | Route | Description | Success |
| --- | --- | --- | --- |
| GET | /tasks | Get all tasks | 200 |
| GET | /tasks/:id | Get one task by ID | 200 |
| POST | /tasks | Create a task | 201 |
| PATCH | /tasks/:id | Update some fields of a task | 200 |
| DELETE | /tasks/:id | Delete a task | 204 |

Invalid input returns 400. An unknown task ID returns 404.

Example body for `POST /tasks`:

```json
{
  "title": "Study",
  "description": "Chapter 3",
  "status": "TODO"
}
```

Only `title` is required. `status` can be `TODO`, `IN_PROGRESS` or `DONE`, and defaults to `TODO`.

## Tests

I tested the endpoints by hand in Swagger. I did not write automated tests for the tasks code.

## AI usage

I'm new to JavaScript and NestJS, so I used Claude throughout this project. It helped me write the code for the controller, service and DTOs, and explained what each function does and how the parts work together. I also used it to help check that the endpoints worked and returned the correct status codes, and to draft this README.

One thing I had to change: the title validation Claude gave me accepted a title made only of spaces, because `@IsNotEmpty()` only rejects a completely empty string. We found this while reviewing the code together. I added a `@Transform` that trims the title before it is validated, then checked in Swagger that it returns 400.