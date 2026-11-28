import postgres from 'postgres';

const connection = process.env.BLOG_DATABASE_URL;
const sql = postgres(connection, { ssl: 'verify-full', max: 1 });

async function run() {
  const [p] = await sql`SELECT content_json FROM public.blog_posts WHERE id = 12`;
  const content = p.content_json.content;

  console.log('--- DOC[8] (Inputs / CFPB Link) ---');
  console.log(JSON.stringify(content[8], null, 2));

  console.log('\n--- DOC[21] (Freddie Mac PMMS Dates) ---');
  console.log(JSON.stringify(content[21], null, 2));

  console.log('\n--- DOC[30] (PMI 80% / 78%) ---');
  console.log(JSON.stringify(content[30], null, 2));

  console.log('\n--- DOC[32] (Total Home Ownership / PITI) ---');
  console.log(JSON.stringify(content[32], null, 2));

  console.log('\n--- DOC[34] (How to Compare Offers) ---');
  console.log(JSON.stringify(content[34], null, 2));

  await sql.end();
}

run().catch(console.error);
