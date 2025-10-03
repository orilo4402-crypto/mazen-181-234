document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const forgotLink = document.getElementById('forgotLink');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const identifier = document.getElementById('loginIdentifier').value.trim();
    const password = document.getElementById('loginPassword').value;

    const savedEmail = localStorage.getItem('userEmail');
    const savedPhone = localStorage.getItem('userPhone');
    const savedPassword = localStorage.getItem('userPassword');

    if ((identifier === savedEmail || identifier === savedPhone) && password === savedPassword) {
      
      // 
Swal.fire({
  title: 'اكتب اسم الكورس 🎓',
  input: 'text',
  inputPlaceholder: 'Name-Courses ',
  showCancelButton: true,
  confirmButtonText: 'دخول'
}).then((result) => {
  if (result.isConfirmed) {
    const courseName = result.value.trim();

    if (courseName === "MAZEN-Courses-PROGRAMMING") {
      window.location.href = "/courses-programming/courses-programming.html";
    } else if (courseName === "AL-HARAM-Courses-Trading2") {
      window.location.href = "/courses-trading/courses-trading.html"; 
    } else if (courseName === "ZAYED-Courses-Montage") {
      window.location.href = "/courses-montage/courses-montage.html"; 
    } else {
      Swal.fire('❌ خطأ', 'اسم الكورس غير صحيح', 'error');
    }
  }
});
    } else {
      Swal.fire('❌ خطأ', 'بيانات الدخول غير صحيحة', 'error');
    }
  });
  // 
  forgotLink.addEventListener('click', async (e) => {
    e.preventDefault();
    // .... 
  });
});




// document.addEventListener('DOMContentLoaded', () => {
//   const loginForm = document.getElementById('loginForm');
//   const forgotLink = document.getElementById('forgotLink');

//   loginForm.addEventListener('submit', async (e) => {
//     e.preventDefault();

//     const identifier = document.getElementById('loginIdentifier').value.trim();
//     const password = document.getElementById('loginPassword').value;

//     try {
//       //  API الباك اند
//       const response = await fetch('//api', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ identifier, password })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         //
//         Swal.fire({
//           title: 'اكتب اسم الكورس 🎓',
//           input: 'text',
//           inputPlaceholder: 'Name-Courses ',
//           showCancelButton: true,
//           confirmButtonText: 'دخول'
//         }).then((result) => {
//           if (result.isConfirmed) {
//             const courseName = result.value.trim();

//             if (courseName === "MAZEN-Courses-PROGRAMMING") {
//               window.location.href = "courses-programming/courses-programming.html"; 
//             } else if (courseName === "AL-HARAM-Courses-Trading2") {
//               window.location.href = "courses-trading/courses-trading.html"; 
//             } else if (courseName === "ZAYED-Courses-Montage") {
//               window.location.href = "courses-montage/courses-montage.html"; 
//             } else {
//               Swal.fire('❌ خطأ', 'اسم الكورس غير صحيح', 'error');
//             }
//           }
//         });
//       } else {
//         Swal.fire('❌ خطأ', data.message || 'بيانات الدخول غير صحيحة', 'error');
//       }
//     } catch (error) {
//       console.error(error);
//       Swal.fire('⚠ خطأ', 'حصلت مشكلة في السيرفر', 'error');
//     }
//   });

//   //
//   forgotLink.addEventListener('click', async (e) => {
//     e.preventDefault();
//     // لباك اند   /  
//   });
// });