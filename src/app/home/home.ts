import { Component } from '@angular/core';
import { Router } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private router: Router){}
  // فتح Modal التأكيد
  openConfirmModal() {
    const modalElement = document.getElementById('confirmModal');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();

    // لما يدوس على نعم
    setTimeout(() => {
      const yesBtn = document.getElementById('yesBtn');
      yesBtn?.addEventListener('click', () => {
        modal.hide();
        this.showSuccess();
      });
    }, 100);
  }

  // اظهار Alert وتشغيل حركة الصاروخ
  showSuccess() {
    const alertBox = document.getElementById('successAlert');
    const rocket = document.getElementById('rocket');

    if (alertBox) {
      alertBox.classList.remove('d-none'); // إظهار الـ Alert
    }

    // تشغيل حركة الصاروخ
    if (rocket) {
      rocket.style.animation = 'fly 1s ease-out forwards';
    }

    // اخفاء الـ Alert بعد ثانيتين وإعادة ضبط الصاروخ
    setTimeout(() => {
      if (alertBox) {
        alertBox.classList.add('d-none');
      }
      if (rocket) {
        rocket.style.animation = 'none';
      }
      this.router.navigate(['/all-recipes']);
    }, 2000);
  }
}
