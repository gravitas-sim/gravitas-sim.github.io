// A course pack whose `guide` item names an Observatory guide.
//
// The `guide` item kind opens the 3-D lab's and the mission lab's guided
// investigations only (js/course/pack.js GUIDES). This spec makes the pack a
// course author would write to name an Observatory guide, in whatever build runs
// it: the build's own introductory course, with and without one added `guide`
// item that names `exo-star`. `read` is the build's pack reader, which is what
// opens a course file and a course home link.
export default {
  id: 'course-guide-item',
  async make(load) {
    const { INTRO_ASTRONOMY } = await load(
      'js/data/courses/intro-astronomy.js'
    );
    const { shortHash } = await load('js/course/review.js');
    const control = JSON.parse(JSON.stringify(INTRO_ASTRONOMY));
    const withGuide = JSON.parse(JSON.stringify(INTRO_ASTRONOMY));
    const en = 'Whose light is it?';
    withGuide.units[0].items.push({
      id: 'guide-exo-star',
      kind: 'guide',
      guide: 'exo-star',
      depth: 'core',
      minutes: 17,
      title: {
        en,
        es: '¿De quién es la luz?',
        esOf: shortHash(en),
      },
    });
    return { control, withGuide };
  },
  async read(load, doc) {
    const { validateCoursePack } = await load('js/course/pack.js');
    const { courseApi } = await load('js/course/api.js');
    const r = validateCoursePack(doc, courseApi());
    const problems = Array.isArray(r) ? r : (r.errors ?? []);
    return {
      accepted: problems.length === 0,
      problems: problems.map(p => `${p.path} ${p.code}: ${p.message}`),
    };
  },
  async rewrite(load, doc) {
    return doc;
  },
};
