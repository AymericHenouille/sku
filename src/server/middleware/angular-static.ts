import express from 'express';

export function angularStatic(browserDist: string) {
  return express.static(browserDist, {
    maxAge: '1y',
    index: false,
    redirect: false,
  });
}
