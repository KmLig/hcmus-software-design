const express = require('express');

const Dich_vu = express();
Dich_vu.use(express.json());
Dich_vu.use(express.urlencoded({ extended: true }));

Dich_vu.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'origin, Content-Type, Accept');
    next();
});


Dich_vu.get('/Tinh_tong_GET', (req, res) => {
    var Doi_tuong_A = req.query;
    var So_1 = parseInt(Doi_tuong_A.So_1);
    var So_2 = parseInt(Doi_tuong_A.So_2);
    var Tong = Tinh_tong(So_1, So_2);
    res.send(Tong.toString());
});
Dich_vu.post('/Tinh_tong_POST', (req, res) => {
    var Doi_tuong_A = req.body;
    var So_1 = parseInt(Doi_tuong_A.So_1);
    var So_2 = parseInt(Doi_tuong_A.So_2);
    var Tong = Tinh_tong(So_1, So_2);
    res.send(Tong.toString());
});

function Tinh_tong(So_1, So_2) {
    return So_1 + So_2;
}

Dich_vu.listen(1000, () => {
    console.log('Server is running on port 1000 http://localhost:1000');
});