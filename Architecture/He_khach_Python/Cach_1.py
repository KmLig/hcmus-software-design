import requests

def Tinh_tong(So_1, So_2):
    Doi_tuong_A = {}
    Doi_tuong_A['So_1'] = So_1
    Doi_tuong_A['So_2'] = So_2
    Dia_chi_Dich_vu = 'http://localhost:1000'
    Ma_so_Xu_ly = 'Tinh_tong_GET'
    Dia_chi_Xu_ly = Dia_chi_Dich_vu + '/' + Ma_so_Xu_ly
    Phan_hoi = requests.get(Dia_chi_Xu_ly, params=Doi_tuong_A)
    Tong = int(Phan_hoi.text)
    return Tong

