# One vocabulary across the student interface

The same word names the same thing in the lesson, the control, the accessible name, the help and the report. `tools/interface-vocabulary.json` is the source: each row is one thing, the English and Spanish word for it, the keys that say it and the words it retires. `tests/interfaceVocabulary.test.js` fails when a listed key leaves its row's word or uses a retired one, in either language. Reset, restart and discard keep the terms of `RESET_VOCABULARY.md` as written.

| Row                      | Meaning                                                                             | English                | Spanish                          | Keys |
| ------------------------ | ----------------------------------------------------------------------------------- | ---------------------- | -------------------------------- | ---- |
| `keep-reading`           | Hold a reading, a run or a world with the investigation you are in                  | Keep                   | Guardar                          | 13   |
| `save`                   | Put something away on this device: My work, your collection, the notebook           | Save                   | Guardar                          | 23   |
| `reading`                | A value taken from an instrument                                                    | reading                | lectura                          | 6    |
| `remove-from-collection` | Take an entry out of your collection (the entry itself stays in the Library)        | Remove                 | Quitar                           | 5    |
| `download-document`      | Get a document the page makes for you: a report, a progress file, a token, a backup | Download               | Descargar                        | 8    |
| `continue`               | Go on from where you left off                                                       | Continue               | Continuar                        | 5    |
| `finished`               | An investigation that is over, and the action that ends it                          | Finish                 | Terminar                         | 4    |
| `sandbox`                | The free simulation opened from Explore (a recorded name: the first of the four)    | sandbox                | simulación libre                 | 11   |
| `instructor`             | The person who sets the work (a recorded name: the second of the four)              | instructor             | docente                          | 7    |
| `figure-builder`         | The page that makes an embedded figure (a recorded name: the third of the four)     | Figure builder         | Constructor de figuras           | 2    |
| `course-builder`         | The page that makes a course package (a recorded name: the fourth of the four)      | Course-package builder | Constructor de paquetes de curso | 2    |

## The four things named two ways

- **The sandbox.** English says sandbox everywhere. Spanish said simulador, laboratorio libre, zona de pruebas, espacio de juego and modo libre as well; every student-facing line now says _simulación libre_, the word the navigation and the Library already used.
- **Instructors.** English says instructor. Spanish mixed instructor, profesor and docente (docente 48 lines, profesor 8, instructor 7 before this change); docente is chosen, so the student, report and course lines that said instructor or profesor now say docente. The English instructor documents keep their English names by decision.
- **The figure builder.** _Figure builder_ / _Constructor de figuras_, as the glossary has it; one Spanish line said _creador de figuras_ and now says constructor.
- **The course builder.** _Course-package builder_ / _Constructor de paquetes de curso_. Spanish now says _constructor_ for every builder (system, figure, course package), the maintainer's choice by the rule of one word per kind of thing; the glossary, the navigation, the generated pages and the course catalogs follow. Other _creador_ lines left: the instructor-facing text in `js/instructorPlanText.js`, `js/instructorTermText.js`, `js/teach/kitText.js` and `js/course/packsPage.js` (instructor sources: a change would stale the instructor bundle, the owner's rebuild) and the word list in `tools/navigation-inventory.json`.

## Choices

- **Keep and save are two acts.** Keep holds a reading, a run or a world with the investigation (the lesson text says keep in 93 places and save in 6). Save puts something away on this device: My work, your collection, the notebook. Spanish has one verb, _guardar_, for both.
- **Save as a file** is for something you made (a system, a scenario, a plan, a world, an activity); **Download** is for a document the page makes (a report, a progress file, a token, a backup). Both stay.
- **Saved items** is the stored name of the built-in list in the Library and in My work; it is written into saved records and is not renamed. The words around it say your collection.
- **Resume** stays where a stopped experiment run continues (the Experiment page); **Continue** is for going on from where you left off in the Library, the course home and the investigation card.
- **Clear, Remove and Delete** are left as they are: Clear empties a set (filters, runs, bodies), Remove takes an entry out of a list that keeps it elsewhere, Delete erases something you made.
