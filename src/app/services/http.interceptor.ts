// import { HttpInterceptorFn } from '@angular/common/http';

import { HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  //Get Token data from local storage
  let tokenInfo =
    localStorage.getItem('userToken') ?? localStorage.getItem('token');
  if (tokenInfo) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${tokenInfo}`,
      },
    });
  }
  return next(req);
};

