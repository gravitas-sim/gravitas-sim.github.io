# Three arrangements of the diagnostics pages, measured

`capture.cjs` runs the checks on `/lab3d/` and `/mission/`, rearranges the live
page in three ways (A as built, B and C as described in the file's header) and
records the page height, the document position of the run control and of the
first and last check verdict, and the Tab stops before the run control, at
1366 by 800 and 375 by 812 in English and Spanish. No page was changed. The
captures (English, the deep theme) and `figures.json` (both languages) are the
output of one run; English figures were identical in two runs and the Spanish
phone figures of `/mission/` differed by up to 25 px between them.

The arrangements are made by script, so they carry rough edges a built page
would not (narrow table columns in the lab3d C capture, for one). The figures
are for the arrangement, not for a finished page.
