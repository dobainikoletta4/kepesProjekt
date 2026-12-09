class Feltoltes {
    async kepekfeltolt(kep) {
        try {
            var response = await fetch("https://reeldev.hu/api/6b12cc3f697fd834410652/kepgyujto", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(kep)
            })

            var data = await response.json()

            if (data["message"] == "Data Created") {
                alert("Adat mentve!")
            }
        }
        catch (error) {
            alert(error)
        }
    }
}