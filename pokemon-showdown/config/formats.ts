// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts
/*
If you want to add custom formats, create a file in this folder named: "custom-formats.ts"
*/

export const Formats: import('../sim/dex-formats').FormatList = [
	// Pokemon Losca Pullos
	///////////////////////////////////////////////////////////////////
	{
  name: "[Gen 9] Custom single",
  mod: "gen9",
  gameType: "single",
  searchShow: false,
		debug: true,
		battle: { trunc: Math.trunc },
		// no restrictions, for serious (other than team preview)
		ruleset: ['Team Preview', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100',],
},

	{
  name: "[Gen 9] Custom Multi",
  mod: "gen9",
  gameType: "multi",
  searchShow: false,
		debug: true,
		battle: { trunc: Math.trunc },
		// no restrictions, for serious (other than team preview)
		ruleset: ['Team Preview', 'Cancel Mod', 'Max Team Size = 24', 'Max Move Count = 24', 'Max Level = 9999', 'Default Level = 100','Picked Team Size = 3' ],
},
];

