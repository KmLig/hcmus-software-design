const Xu_ly_HTTP = require('axios');

async function Tinh_tong(So_1, So_2) {
var Doi_tuong_A = {}
Doi_tuong_A.So_1 = So_1
Doi_tuong_A.So_2 = So_2
var Dia_chi_Dich_vu = 'http://localhost:1000'
var Ma_so_Xu_ly = 'Tinh_tong_GET'
var Dia_chi_Xu_ly = Dia_chi_Dich_vu + '/' + Ma_so_Xu_ly
var Phan_hoi = await Xu_ly_HTTP.get(Dia_chi_Xu_ly, { params: Doi_tuong_A })
return Phan_hoi.data
}

async function Xy_ly() {
    var Tong = await Tinh_tong(1, 2)
    console.log(Tong)
}

Xy_ly()

