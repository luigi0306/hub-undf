require('dotenv').config({ path: '.env.local' });
async function run() {
  const key = process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const models = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`).then(res => res.json());
  if (models.error) console.error(models.error);
  else console.log(models.models.map(m => m.name));
}
run();
