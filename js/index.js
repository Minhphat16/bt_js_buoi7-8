// =======================
// Khai báo mảng chung
// =======================
let arrNumber = [];

// =======================
// Thêm số vào mảng
// =======================
document.getElementById('btnThemSo').onclick = function () {
    let so = Number(document.getElementById('soNhap').value);

    if (document.getElementById('soNhap').value === '') return;

    arrNumber.push(so);
    document.getElementById('txtMang').innerHTML = arrNumber.join(', ');
};

// =======================
// Bài 1: Tính tổng số dương
// =======================
document.getElementById('btnTinhTong').onclick = function () {
    let tong = 0;

    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            tong += arrNumber[i];
        }
    }

    document.getElementById('txtTong').innerHTML = tong;
};

// =======================
// Bài 2: Đếm số dương
// =======================
document.getElementById('btnDemSo').onclick = function () {
    let dem = 0;

    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            dem++;
        }
    }

    document.getElementById('ketQuab2').innerHTML =
        ` Số lượng số dương: <b>${dem}</b>`;
};

// =======================
// Bài 3: Tìm số nhỏ nhất
// =======================
document.getElementById('btnTimSoNhoNhat').onclick = function () {
    if (arrNumber.length === 0) {
        document.getElementById('ketQuab3').innerHTML = 'Mảng rỗng';
        return;
    }

    let min = arrNumber[0];

    for (let i = 1; i < arrNumber.length; i++) {
        if (arrNumber[i] < min) {
            min = arrNumber[i];
        }
    }

    document.getElementById('ketQuab3').innerHTML =
        ` Số nhỏ nhất: <b>${min}</b>`;
};

// =======================
// Bài 4: Tìm số dương nhỏ nhất
// =======================
document.getElementById('btnTimSoDuongNhoNhat').onclick = function () {
    let minDuong = null;

    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            if (minDuong === null || arrNumber[i] < minDuong) {
                minDuong = arrNumber[i];
            }
        }
    }

    document.getElementById('ketQuab4').innerHTML =
        minDuong === null
            ? ' Không có số dương'
            : ` Số dương nhỏ nhất: <b>${minDuong}</b>`;
};

// =======================
// Bài 5: Tìm số chẵn cuối cùng
// =======================
document.getElementById('btnTimSoChan').onclick = function () {
    let soChanCuoi = -1;

    for (let i = arrNumber.length - 1; i >= 0; i--) {
        if (arrNumber[i] % 2 === 0) {
            soChanCuoi = arrNumber[i];
            break;
        }
    }

    document.getElementById('ketQuab5').innerHTML =
        ` Số chẵn cuối cùng: <b>${soChanCuoi}</b>`;
};

// =======================
// Bài 6: Đổi chỗ 2 phần tử
// =======================
document.getElementById('btnDoiCho').onclick = function () {
    let index1 = Number(document.getElementById('index1').value);
    let index2 = Number(document.getElementById('index2').value);

    if (
        isNaN(index1) || isNaN(index2) ||
        index1 < 0 || index2 < 0 ||
        index1 >= arrNumber.length ||
        index2 >= arrNumber.length
    ) {
        document.getElementById('ketQuab6').innerHTML =
            ' Vị trí không hợp lệ';
        return;
    }

    let temp = arrNumber[index1];
    arrNumber[index1] = arrNumber[index2];
    arrNumber[index2] = temp;

    document.getElementById('ketQuab6').innerHTML =
        ` Mảng sau khi đổi: <b>${arrNumber.join(', ')}</b>`;
};

// =======================
// Bài 7: Sắp xếp tăng dần
// =======================
document.getElementById('btnSapXep').onclick = function () {
    arrNumber.sort(function (a, b) {
        return a - b;
    });

    document.getElementById('ketQuab7').innerHTML =
        ` Mảng sau khi sắp xếp: <b>${arrNumber.join(', ')}</b>`;
};

// =======================
// Bài 8: Tìm số nguyên tố đầu tiên
// =======================

// Hàm kiểm tra số nguyên tố
function laSoNguyenTo(n) {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

document.getElementById('btnTimSoNguyenTo').onclick = function () {
    let soNguyenToDauTien = -1;

    for (let i = 0; i < arrNumber.length; i++) {
        if (laSoNguyenTo(arrNumber[i])) {
            soNguyenToDauTien = arrNumber[i];
            break; 
        }
    }

    document.getElementById('ketQuab8').innerHTML =
        soNguyenToDauTien === -1
            ? ' Không có số nguyên tố trong mảng'
            : ` Số nguyên tố đầu tiên là: <b>${soNguyenToDauTien}</b>`;
};


// =======================
// Bài 9: Đếm số nguyên
// =======================
document.getElementById('btnDemSoNguyen').onclick = function () {
    let dem = 0;

    for (let i = 0; i < arrNumber.length; i++) {
        if (Number.isInteger(arrNumber[i])) {
            dem++;
        }
    }

    document.getElementById('ketQuab9').innerHTML =
        ` Số lượng số nguyên trong mảng là: <b>${dem}</b>`;
};


// =======================
// Bài 10: So sánh số lượng số âm và số dương
// =======================
document.getElementById('btnSoSanhAmDuong').onclick = function () {
    let demSoAm = 0;
    let demSoDuong = 0;

    for (let i = 0; i < arrNumber.length; i++) {
        if (arrNumber[i] > 0) {
            demSoDuong++;
        } else if (arrNumber[i] < 0) {
            demSoAm++;
        }
    }

    let ketQua = '';

    if (demSoDuong > demSoAm) {
        ketQua = ' Số dương nhiều hơn số âm';
    } else if (demSoDuong < demSoAm) {
        ketQua = ' Số âm nhiều hơn số dương';
    } else {
        ketQua = ' Số lượng số âm và số dương bằng nhau';
    }

    document.getElementById('ketQuab10').innerHTML = `
         Số dương: <b>${demSoDuong}</b><br>
         Số âm: <b>${demSoAm}</b><br>
        <b>${ketQua}</b>
    `;
};



