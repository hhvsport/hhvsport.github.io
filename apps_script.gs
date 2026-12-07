// Dán vào Extensions > Apps Script của Google Sheet "Đơn hàng web", rồi Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone)
function doPost(e){
  var o=JSON.parse(e.postData.contents);
  var sh=SpreadsheetApp.getActive().getSheetByName('Đơn')||SpreadsheetApp.getActive().insertSheet('Đơn');
  if(sh.getLastRow()===0) sh.appendRow(['Thời gian','Mã đơn','Họ tên','SĐT','Địa chỉ','Thanh toán','Ghi chú','STT','Mã SP','Size','SL','Đơn giá','Thành tiền','Tổng đơn']);
  o.items.forEach(function(i){
    sh.appendRow([o.time,o.id,o.name,"'"+o.phone,o.addr,o.pay,o.note,i.n,i.c,i.s,i.q,i.s1,i.s1*i.q,o.total]);
  });
  return ContentService.createTextOutput('ok');
}
