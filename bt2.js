/* 
    RENDER dữ liệu bằng DOM

*/

// mảng quản lý nhiều sinh viên
// một sinh viên là 1 đối tượng object

let students = [
  {
    id: 1,
    name: "Lê Minh Sơn",
    className: "CNTT5",
    email: "son@gmail.com",
    studentId: "MS01",
  },
  {
    id: 2,
    name: "Lê Minh Thu",
    className: "CNTT5",
    email: "thu@gmail.com",
    studentId: "MS02",
  },
  {
    id: 3,
    name: "Lê Minh Huyền",
    className: "CNTT5",
    email: "huyen@gmail.com",
    studentId: "MS03",
  },
];

// function render students
function renderStudents() {
  let str = "";
  for (let i = 0; i < students.length; i++) {
    str += `  <tr>
        <td>1</td>
        <td>Lê Minh Sơn</td>
        <td>CNTT5</td>
        <td>MS01</td>
        <td>son@gmail.com</td>
      </tr>`;
  }

  document.getElementById("students").innerHTML = str;
}
renderStudents();
document.getElementById("list").innerHTML = ` <li>1</li>
        <li>2</li>
        <li>3</li>
        <li>4</li>
        <li>5</li>`;
