
const apiBaseUrl = "https://api.open-meteo.com/v1/elevation?"
export const handler = async(event:any|null, context:any|null) => {
      let latitude = '32.9121792'
      let longitude = '-96.6524928'
      fetch(apiBaseUrl + new URLSearchParams({
        latitude: latitude,
        longitude: longitude
      }).toString(), {
        method: 'GET',
      }).then(async response => {
        let value = await response.json();
        console.log(value.elevation[0])
      }).catch(err => {console.log(err);});

}
handler(null, null)
