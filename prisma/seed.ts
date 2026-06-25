import { PrismaClient } from '../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const utilityTypes = ['Вода', 'Ток', 'Интернет'];

  console.log('🌱 Начинаем заполнение базы данных (Seeding)...');

  for (const name of utilityTypes) {
    const type = await prisma.utilityType.upsert({
      where: { name },
      update: {}, // Если уже существует, ничего не меняем
      create: { name }, // Если нет, создаем (ID сгенерируется автоматически)
    });
    console.log(`✅ Тип коммунальных услуг: "${type.name}" готов.`);
  }

  // Заполнение домохозяйства "Черно море 1, 82" и квартир 1-4
  const householdName = 'Черно море 1, 82';
  const existingHousehold = await prisma.household.findFirst({
    where: { name: householdName },
  });

  if (!existingHousehold) {
    const address = await prisma.address.create({
      data: {
        street: 'Черно море 1',
        streetNumber: '82',
      },
    });

    const household = await prisma.household.create({
      data: {
        name: householdName,
        addressId: address.id,
      },
    });

    for (let i = 1; i <= 4; i++) {
      await prisma.apartment.create({
        data: {
          number: i,
          householdId: household.id,
        },
      });
    }
    console.log(
      `🏠 Домохозяйство "${household.name}" с квартирами 1-4 успешно создано.`,
    );
  } else {
    console.log(
      `🏠 Домохозяйство "${existingHousehold.name}" уже существует в базе данных.`,
    );
  }
}

main()
  .catch((e) => {
    console.error('❌ Ошибка во время сидинга:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
