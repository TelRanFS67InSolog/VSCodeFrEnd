//window => document window.document

console.log(window.document === document)
console.log(window.navigator.language)
console.log(window.screen.width)
console.log(window.screen.height)
window.navigator.geolocation.getCurrentPosition(
    function (position) {
        console.log(position.coords.latitude);
        console.log(position.coords.longitude);
    }, function (err) {
        console.log(err);
    })
// window.history.back()