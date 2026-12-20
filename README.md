# Ritam Sen · Engineering portfolio

[Live portfolio](https://ritamsen21.github.io/ritam-portfolio-app/)

Angular 19 portfolio with a filterable project gallery, lightweight CSS motion and accessible section navigation.

Run `npm ci` followed by `npm start` for development. Run `npm run build -- --base-href /ritam-portfolio-app/` for GitHub Pages. Publish the browser directory under dist/ritam-portfolio-app to gh-pages, with a copy of index.html as 404.html for legacy links.

Edit the layout in src/app/app.component.html and project data in src/app/app.component.ts. The downloadable résumé and portrait are under src/assets.


## ClinicFlow

The Angular demo runs locally in the browser with three synthetic requests. The standalone Python example mirrors the same scheduling rules. It requires no credentials, patient records or external calendar.

In a Python 3.11+ virtual environment, run `python -m pip install fastapi uvicorn` and `python -m uvicorn clinicflow:app`. Visit http://127.0.0.1:8000/docs and try POST /schedule with `{"case_id":"CF-01"}`. To approve the proposal, submit `{"case_id":"CF-01","approve_slot":"Mon 11:00"}`. A mismatched slot returns 409. CF-03 illustrates a request with no available slot.
