import Swal from "sweetalert2";

type Icon = 'error' | 'success' | 'warning' | 'info' | 'question';

export class MessageUtil {
    swalMessage(title: string, icon: Icon): void {
        const Toast = Swal.mixin({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
          }
        });
    
        Toast.fire({
          title: title,
          icon: icon,
        });
      }
}