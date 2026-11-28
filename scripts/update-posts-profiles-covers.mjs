import postgres from 'postgres';

const connection = process.env.BLOG_DATABASE_URL;
if (!connection) {
  console.error('Missing BLOG_DATABASE_URL');
  process.exit(1);
}

const sql = postgres(connection, { ssl: 'verify-full', max: 2 });

async function upsertAsset(asset) {
  const existing = await sql`SELECT id FROM public.blog_assets WHERE object_key = ${asset.object_key}`;
  if (existing.length > 0) {
    const id = existing[0].id;
    await sql`
      UPDATE public.blog_assets
      SET public_url = ${asset.public_url},
          original_filename = ${asset.original_filename},
          media_type = ${asset.media_type},
          size_bytes = ${asset.size_bytes},
          width = ${asset.width},
          height = ${asset.height},
          alt_text = ${asset.alt_text},
          caption = ${asset.caption}
      WHERE id = ${id}
    `;
    console.log(`Updated asset ${id}: ${asset.object_key}`);
    return id;
  } else {
    const [inserted] = await sql`
      INSERT INTO public.blog_assets (
        object_key, public_url, original_filename, media_type,
        size_bytes, width, height, alt_text, caption
      ) VALUES (
        ${asset.object_key}, ${asset.public_url}, ${asset.original_filename}, ${asset.media_type},
        ${asset.size_bytes}, ${asset.width}, ${asset.height}, ${asset.alt_text}, ${asset.caption}
      )
      RETURNING id
    `;
    console.log(`Inserted asset ${inserted.id}: ${asset.object_key}`);
    return inserted.id;
  }
}

async function main() {
  // 1. Upsert Cover Assets
  const asset1Id = await upsertAsset({
    object_key: 'blogs/e_sahulat/home-loan-pre-approval-guide-2026.webp',
    public_url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/28a1f2cd-bb68-45df-9af3-50bd949c57f8.webp',
    original_filename: 'Home-Loan-Pre-Approval-Underwriter-Timeline.webp',
    media_type: 'image/webp',
    size_bytes: 139116,
    width: 1536,
    height: 1024,
    alt_text: 'Home Loan Pre-Approval Process and Underwriting Verification Documents',
    caption: 'Step-by-step home loan pre-approval and conditional underwriting approval workflow.'
  });

  const asset2Id = await upsertAsset({
    object_key: 'blogs/e_sahulat/car-loan-after-bankruptcy-500-credit-score.webp',
    public_url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/ffee7fa8-73a5-479c-a8b4-f67aa8b9c6c9.webp',
    original_filename: 'Car-Loan-After-Bankruptcy-Bad-Credit.webp',
    media_type: 'image/webp',
    size_bytes: 241826,
    width: 1920,
    height: 1291,
    alt_text: 'Auto Financing After Bankruptcy, Chapter 7 Rules, and 500 Credit Score Approval',
    caption: 'Complete guide to securing car financing after bankruptcy and rebuilding credit.'
  });

  const asset3Id = await upsertAsset({
    object_key: 'blogs/e_sahulat/trade-in-car-with-loan-negative-equity.webp',
    public_url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/a7210834-149b-4aae-a70d-1d76e0cf49b7.webp',
    original_filename: 'Trade-In-Car-With-Loan-Cosigners.webp',
    media_type: 'image/webp',
    size_bytes: 105432,
    width: 1290,
    height: 860,
    alt_text: 'Trading in a Car with an Existing Loan, Negative Equity Rollover, and Cosigner Release',
    caption: 'Evaluating vehicle trade-in equity, payoff balances, and loan refinancing.'
  });

  // 2. Existing Author Profiles
  const ashaazProfile = {
    name: 'Ashaaz Ahmed',
    designation: 'Finance Content Strategist',
    avatar_url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/authors/4/8fb19deacd122f1b43b188ba68bc3922cb1e25ab3babc61bb333d3e3942c426b.webp',
    description: 'Develops target-driven content strategies to ensure financial topics effectively reach and engage the intended target audience. Specializes in consumer lending, mortgages, and wealth management.'
  };

  const alexanderProfile = {
    name: 'Alexander John',
    designation: 'Consumer Credit & Auto Lending Analyst',
    avatar_url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/authors/1/bilal-ahmed-f1f8af1c58d234615a4919c36294d950d93a4e7fcf18b34ed0f6288e90af96e3.webp',
    description: 'Financial research analyst specializing in credit score distribution, subprime auto loan underwriting, vehicle depreciation modeling, and negative equity resolution.'
  };

  // 3. Update Article 1
  const slug1 = 'how-to-get-pre-approved-for-a-home-loan';
  const [p1] = await sql`SELECT metadata_json FROM public.blog_posts WHERE slug = ${slug1}`;
  if (p1) {
    const meta1 = {
      ...p1.metadata_json,
      author: { name: ashaazProfile.name, jobTitle: ashaazProfile.designation },
      author_description: ashaazProfile.description,
      cover_image: {
        asset_id: asset1Id,
        url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/28a1f2cd-bb68-45df-9af3-50bd949c57f8.webp',
        alt_text: 'Home Loan Pre-Approval Process and Underwriting Verification Documents'
      },
      open_graph: {
        url: `https://www.e-sahulat.com/en/blog/${slug1}`,
        type: 'article',
        title: 'How to Get Pre-Approved for a Home Loan: 2026 Process & Underwriting Timeline',
        description: 'Complete guide to getting pre-approved for a home loan, credit score tiers, DTI rules, and what happens when an underwriter issues conditional loan approval.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/28a1f2cd-bb68-45df-9af3-50bd949c57f8.webp'
      },
      twitter: {
        card: 'summary_large_image',
        title: 'How to Get Pre-Approved for a Home Loan: 2026 Process & Underwriting Timeline',
        description: 'Complete guide to getting pre-approved for a home loan, credit score tiers, DTI rules, and what happens when an underwriter issues conditional loan approval.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/28a1f2cd-bb68-45df-9af3-50bd949c57f8.webp'
      }
    };

    await sql`
      UPDATE public.blog_posts
      SET author_name = ${ashaazProfile.name},
          author_designation = ${ashaazProfile.designation},
          author_avatar_url = ${ashaazProfile.avatar_url},
          author_description = ${ashaazProfile.description},
          cover_asset_id = ${asset1Id},
          metadata_json = ${sql.json(meta1)},
          updated_at = now()
      WHERE slug = ${slug1}
    `;
    console.log(`Updated post: ${slug1} with Ashaaz profile & cover asset ${asset1Id}`);
  }

  // 4. Update Article 2
  const slug2 = 'can-i-get-a-car-loan-after-bankruptcy';
  const [p2] = await sql`SELECT metadata_json FROM public.blog_posts WHERE slug = ${slug2}`;
  if (p2) {
    const meta2 = {
      ...p2.metadata_json,
      author: { name: alexanderProfile.name, jobTitle: alexanderProfile.designation },
      author_description: alexanderProfile.description,
      cover_image: {
        asset_id: asset2Id,
        url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/ffee7fa8-73a5-479c-a8b4-f67aa8b9c6c9.webp',
        alt_text: 'Auto Financing After Bankruptcy, Chapter 7 Rules, and 500 Credit Score Approval'
      },
      open_graph: {
        url: `https://www.e-sahulat.com/en/blog/${slug2}`,
        type: 'article',
        title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026 Rules)',
        description: 'Learn how to get a car loan after Chapter 7 or 13 bankruptcy, qualifying with a 500 credit score, pre-approvals without credit score harm, and repo rules.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/ffee7fa8-73a5-479c-a8b4-f67aa8b9c6c9.webp'
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026 Rules)',
        description: 'Learn how to get a car loan after Chapter 7 or 13 bankruptcy, qualifying with a 500 credit score, pre-approvals without credit score harm, and repo rules.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/ffee7fa8-73a5-479c-a8b4-f67aa8b9c6c9.webp'
      }
    };

    await sql`
      UPDATE public.blog_posts
      SET author_name = ${alexanderProfile.name},
          author_designation = ${alexanderProfile.designation},
          author_avatar_url = ${alexanderProfile.avatar_url},
          author_description = ${alexanderProfile.description},
          cover_asset_id = ${asset2Id},
          metadata_json = ${sql.json(meta2)},
          updated_at = now()
      WHERE slug = ${slug2}
    `;
    console.log(`Updated post: ${slug2} with Alexander profile & cover asset ${asset2Id}`);
  }

  // 5. Update Article 3
  const slug3 = 'can-i-trade-in-a-car-with-a-loan';
  const [p3] = await sql`SELECT metadata_json FROM public.blog_posts WHERE slug = ${slug3}`;
  if (p3) {
    const meta3 = {
      ...p3.metadata_json,
      author: { name: alexanderProfile.name, jobTitle: alexanderProfile.designation },
      author_description: alexanderProfile.description,
      cover_image: {
        asset_id: asset3Id,
        url: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/a7210834-149b-4aae-a70d-1d76e0cf49b7.webp',
        alt_text: 'Trading in a Car with an Existing Loan, Negative Equity Rollover, and Cosigner Release'
      },
      open_graph: {
        url: `https://www.e-sahulat.com/en/blog/${slug3}`,
        type: 'article',
        title: 'Can I Trade in a Car With a Loan? Refinancing, Negative Equity & Removing Cosigners',
        description: 'Discover how to trade in a car with an existing auto loan, handle negative equity, get a cosigner off the loan, and avoid 96-month financing traps.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/a7210834-149b-4aae-a70d-1d76e0cf49b7.webp'
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Can I Trade in a Car With a Loan? Refinancing, Negative Equity & Removing Cosigners',
        description: 'Discover how to trade in a car with an existing auto loan, handle negative equity, get a cosigner off the loan, and avoid 96-month financing traps.',
        image: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/e_sahulat/a7210834-149b-4aae-a70d-1d76e0cf49b7.webp'
      }
    };

    await sql`
      UPDATE public.blog_posts
      SET author_name = ${alexanderProfile.name},
          author_designation = ${alexanderProfile.designation},
          author_avatar_url = ${alexanderProfile.avatar_url},
          author_description = ${alexanderProfile.description},
          cover_asset_id = ${asset3Id},
          metadata_json = ${sql.json(meta3)},
          updated_at = now()
      WHERE slug = ${slug3}
    `;
    console.log(`Updated post: ${slug3} with Alexander profile & cover asset ${asset3Id}`);
  }

  console.log('All posts updated with verified profiles and featured images!');
  await sql.end();
}

main().catch(err => {
  console.error('Update error:', err);
  process.exit(1);
});
