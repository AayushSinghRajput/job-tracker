import { PrismaClient, JobType, ApplicationStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  await prisma.application.deleteMany();

  const applications = [
    {
      company_name: 'Google',
      job_title: 'Software Engineering Intern',
      job_type: JobType.Internship,
      status: ApplicationStatus.Interviewing,
      applied_date: new Date('2024-01-15'),
      notes: 'Referred by a friend on the Maps team.',
    },
    {
      company_name: 'Stripe',
      job_title: 'Full Stack Engineer',
      job_type: JobType.FullTime,
      status: ApplicationStatus.Applied,
      applied_date: new Date('2024-02-01'),
      notes: 'Applied via LinkedIn. Position focuses on payment infrastructure.',
    },
    {
      company_name: 'Vercel',
      job_title: 'Frontend Engineer',
      job_type: JobType.FullTime,
      status: ApplicationStatus.Offer,
      applied_date: new Date('2024-01-20'),
      notes: 'Great culture fit. Remote-first team.',
    },
    {
      company_name: 'Meta',
      job_title: 'Software Engineer Intern',
      job_type: JobType.Internship,
      status: ApplicationStatus.Rejected,
      applied_date: new Date('2024-01-10'),
      notes: 'Did not pass the system design round.',
    },
    {
      company_name: 'Shopify',
      job_title: 'Backend Developer',
      job_type: JobType.PartTime,
      status: ApplicationStatus.Applied,
      applied_date: new Date('2024-02-10'),
    },
  ];

  for (const app of applications) {
    await prisma.application.create({ data: app });
  }

  console.log(`✅ Seeded ${applications.length} applications.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
