/**
 * @param { import("knex").Knex } knex
 */
exports.seed = async function (knex) {
  await knex("tasks").insert([
    {
      id: 1,
      title: "Set up repo",
      description: "Initialize project and CI",
      team_id: 1,
      assigned_to: 1,
      due_date: new Date().toISOString().substring(0, 10),
      status: "in_progress",
      created_by: 1,
    },
    {
      id: 2,
      title: "Build login page",
      description: "Implement login and register UI",
      team_id: 1,
      assigned_to: 2,
      due_date: null,
      status: "pending",
      created_by: 1,
    },
  ]);
};
