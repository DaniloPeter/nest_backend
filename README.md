Nest App
From now on, a schema change is: edit prisma/schema.prisma, then run
npx prisma contract emit
npx prisma migration plan --name <change>
npx prisma db migrate
