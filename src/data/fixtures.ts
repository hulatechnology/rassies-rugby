// 2027 touring calendar (Argentine touring sides), from the business's fixture poster.
// Sides are listed in the same order as the poster.
export interface Fixture {
  date: string; // as shown
  sortKey: string; // YYYY-MM-DD for ordering
  sides: [string] | [string, string]; // club slugs; one side when it is a rugby day or festival
  event?: string; // name of the rugby day or festival
  teams: string;
  venue: string;
}

export const fixtures2027: Fixture[] = [
  { date: "23 or 25 Jan", sortKey: "2027-01-23", sides: ["grizzlies", "la-tablada"], teams: "3 teams", venue: "Tuine, Pretoria" },
  { date: "3 Feb", sortKey: "2027-02-03", sides: ["la-tablada", "hamiltons"], teams: "3 teams", venue: "Sea Point, Cape Town" },
  { date: "13 Feb", sortKey: "2027-02-13", sides: ["san-patricio", "connect-ntk"], teams: "2 senior teams", venue: "Parow, Cape Town" },
  { date: "13 Feb", sortKey: "2027-02-13", sides: ["cuba", "grizzlies"], teams: "6 U19 teams", venue: "Pretoria" },
  { date: "20 Feb", sortKey: "2027-02-20", sides: ["monte-grande", "false-bay"], teams: "3 senior teams", venue: "Constantia, Cape Town" },
  { date: "20 Feb", sortKey: "2027-02-20", sides: ["cuba"], event: "Hamilton SP Rugby Festival", teams: "Festival", venue: "Sea Point, Cape Town" },
  { date: "5 Mar", sortKey: "2027-03-05", sides: ["curupayti"], event: "Kraaifontein Rugby Day", teams: "4 teams", venue: "Kraaifontein, Cape Town" },
].sort((a, b) => a.sortKey.localeCompare(b.sortKey)) as Fixture[];
