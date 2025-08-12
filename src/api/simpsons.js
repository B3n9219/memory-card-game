const baseUrl = "https://cdn.thesimpsonsapi.com/"
const imageSize = "500"

export default async function fetchApiData() {
    const response = await fetch("https://thesimpsonsapi.com/api/characters")
    const unfilteredData = await response.json()
    let filteredData = []
    for (let item of unfilteredData.results) {
        filteredData.push({id: item.id, name: item.name, imageUrl: baseUrl + imageSize + item.portrait_path})
    }
    return filteredData
}
