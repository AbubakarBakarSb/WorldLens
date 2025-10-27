import countriesData from './data.json'

export default {
	// Return the array of all languages(sorted)
	getAllLanguages: () => {
		const allLanguages = []

		countriesData.forEach((country) => {
			if (country.languages) {
				return country.languages.forEach((language) => {
					if (!allLanguages.includes(language.name)) {
						allLanguages.push(language.name)
					}
				})
			}
		})
		return allLanguages.sort()
	},
	// Return the array of all Sub-Reigions(sorted)
	getAllSubRegions: () => {
		const allSubRegions = []

		countriesData.forEach((country) => {
			if (country.subregion && !allSubRegions.includes(country.subregion)) {
				allSubRegions.push(country.subregion)
			}
		})
		return allSubRegions.sort()
	},
	// Return the array of all timezones(sorted)
	getAllTimeZones: () => {
		const allTimeZones = []

		countriesData.forEach((country) => {
			if (country.timezones) {
				return country.timezones.forEach((timezone) => {
					if (!allTimeZones.includes(timezone) && timezone != 'UTC') {
						allTimeZones.push(timezone)
					}
				})
			}
		})
		return allTimeZones.sort()
	},
}
