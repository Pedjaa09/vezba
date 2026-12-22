function validirajFormu(event) {
            event.preventDefault();

            const imePrezime = document.getElementById("imePrezime").value;
            const email = document.getElementById("email").value;
            const telefon = document.getElementById("telefon").value;

            const ime = /^[a-zA-ZčćžšđČĆŽŠĐ\s]+$/;

            const email1 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            const telefon1 = /^\d{3}-\d{3}-\d{4}$/;    

            if (!ime.test(imePrezime) || imePrezime === "") {
                alert("Greška: Polje 'Ime i prezime' sme da sadrži samo velika, mala slova i prazninu!");
                return false;
            }

           if (email1 !== " " && !email1.test(email)) {
                alert("Greška: Unesite ispravnu email adresu!");
                return false;
        
           }

            if (!telefon1.test(telefon)) {
                alert("Greška: Telefon mora biti u tačnom formatu!");
                return false;
            }

            const izabraneBoje = document.querySelectorAll('input[name="boje"]:checked');
            if (izabraneBoje.length === 0) {
                alert("Greška: Morate izabrati bar jednu boju za prvo pitanje!");
                return false;
            }

            let odgovoriPrvo = [];
            izabraneBoje.forEach((checkbox) => {
                odgovoriPrvo.push(checkbox.value);
            });

            const izabranaHimna = document.querySelector('input[name="himna"]:checked');
            if (!izabranaHimna) {
                alert("Greška: Morate izabrati odgovor na drugo pitanje!");
                return false;
            }

            const rezultatDiv = document.getElementById("rezultat");
            rezultatDiv.style.display = "block";
            rezultatDiv.innerHTML = `Učesnik <strong>${imePrezime}</strong> je odgovorio na prvo pitanje: <strong>${odgovoriPrvo.join(", ")}</strong>, na drugo pitanje: <strong>${izabranaHimna.value}</strong>.`;
        
        }
