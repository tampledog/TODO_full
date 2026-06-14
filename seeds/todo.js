/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('todo').del().then(function () {
    const todos = [
      {
        title: 'Build a CRUD App',
        priority: 1,
        description: 'Build a CRUD App with Node.js, Express.js, and PostgreSQL',
      },
      {
        title: 'Do the dishes',
        priority: 3,
      },
      {
        title: 'Render a view',
        priority: 2,
      },
      {
        title: 'Walk a dog',
        priority: 2,
      }
    ];

    return knex('todo').insert(todos);
  })
};
