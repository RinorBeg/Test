import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.meal.deleteMany();
  await prisma.user.deleteMany();

  const users = [
    ["Tina Laufer","TL","Administration"],["Maren Fritsche","MF","Administration"],
    ["Rolf Egli","RE","Administration"],["Lucie Hinnen","LH","Administration"],
    ["Thomas Trutmann","TT","Administration"],["Jan Wiedermeijer","JW","Administration"],
    ["Noel Ambrosini","NA","Administration"],["Philipp Zbinden","PZ","Elektromontage"],
    ["Jannis Tzilavis","JT","Elektromontage"],["Daniele Conidi","DC","Elektromontage"],
    ["Arber Nikqi","AN","Elektromontage"],["Mubarak Daha Kamil","MD","Elektromontage"],
    ["Zekria Muhammad","ZM","Elektromontage"],["Tobias Gauch","TG","Elektromontage"],
    ["Theodoros Kalogranas","TK","Elektromontage"],["Stella Pugliesi","SP","Hauswirtschaft"],
    ["Mika Scherz","MS","Hauswirtschaft"],["Adrian Läuchli","AL","Hauswirtschaft"],
    ["Beat Hubli","BH","Industrie"],["Gaffar Jakupi","GJ","Industrie"],
    ["Bohdan Shapovalov","BS","Industrie"],["Massi Yakobi","MY","Industrie"],
    ["Arel Kilinc","AK","Industrie"],["Papa Assane Dieng","PA","Industrie"],
    ["Aristos Nouvos","AN","Industrie"],["Sean Röthlisberger","SR","Industrie"],
    ["Rahel Stähli","RS","Industrie"],["Christian Muggli","CM","Logistik"],
    ["Stefan Meier","SM","Logistik"],["Alexian Moussa","AM","Logistik"],
    ["Joschua Adrian","JA","Logistik"],["Flamur Ramadani","FR","Logistik"],
    ["Raffael Schrämmli","RS","Logistik"],["Pharithickathir Ambikaivinothan","PA","Logistik"],
    ["Johathan Frias","JF","Logistik"],["Don Jeromie Rieder","DJ","Logistik"],
    ["Lean Shala","LS","Logistik"],["Yahya Muhammad","YM","Logistik"],
    ["Kevin Schoch","KS","Mechanik"],["Alistair Denker","AD","Mechanik"],
    ["Nick Bergmaier","NB","Mechanik"],["Nicolas Mägerle","NM","Mechanik"],
    ["Tim Kalasse","TK","Mechanik"],["Valters Ludvigs","VL","Mechanik"],
    ["Viviane Schloss","VS","Mechanik"],["Mike Nowa","MN","Mechanik"],
    ["Amelia Wild","AW","Mechanik"],["Yves Edemann","YE","Mechanik"],
    ["Marc Huber","MH","Mechanik"]
  ];
  for (const [name, initials, department] of users) {
    await prisma.user.create({data:{name, initials, department}});
  }
  await prisma.user.update({where:{id:1}, data:{role:"ADMIN"}});

  const start = new Date("2026-08-10T12:00:00");
  const titles = [
    "Gemüse-Curry mit Reis und Kräutern",
    "Bündner Capuns mit Kalbsspeck, Rahm, Alpenkäse und Kräutern",
    "Pouletgeschnetzeltes mit Rösti und Gemüse",
    "Pasta mit Tomaten, Basilikum und Parmesan",
    "Falafel-Bowl mit Couscous und Joghurt"
  ];
  for (let i=0;i<5;i++) {
    const date = new Date(start); date.setDate(start.getDate()+i);
    await prisma.meal.create({data:{date,title:titles[i]}});
  }
  const meals = await prisma.meal.findMany({orderBy:{date:"asc"}});
  const allUsers = await prisma.user.findMany({where:{role:"USER"}});
  for (const meal of meals) {
    for (const user of allUsers.slice(0, 49)) {
      await prisma.registration.create({data:{userId:user.id, mealId:meal.id}});
    }
  }
  console.log("Seed abgeschlossen.");
}
main().finally(()=>prisma.$disconnect());
