const Xu_ly_HTTP = require('axios');

function Tinh_tong(So_1, So_2, Ham_Xu_ly) {
    var Doi_tuong_A = {}
    Doi_tuong_A.So_1 = So_1
    Doi_tuong_A.So_2 = So_2
    var Dia_chi_Dich_vu = 'http://localhost:1000'
    var Ma_so_Xu_ly = 'Tinh_tong_POST'
    var Dia_chi_Xu_ly = Dia_chi_Dich_vu + '/' + Ma_so_Xu_ly
    Xu_ly_HTTP.post(Dia_chi_Xu_ly, Doi_tuong_A).then(res => {
        var Tong = res.data
        Ham_Xu_ly(Tong)
    })
}

Tinh_tong(1, 2, (Tong) => {
    console.log(Tong)
})

