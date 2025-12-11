import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DataService } from './data-service';

export const nasrGuard: CanActivateFn = (route, state) => {
   let dataService=inject(DataService);
   let router=inject(Router);
let test:any;
dataService.islogined.subscribe((x)=>{
  test=x;
})
if(test==true){
 return true;
}else{
  router.navigate(['/login']);
  return false;
}
};
