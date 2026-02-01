# VUE 3 + gridstack.js

This repo aim to check capability of using gridstack with vue

### Major problem
- Global RenderCB with no context. [issue](https://github.com/gridstack/gridstack.js/issues/2937)
  - Workaround by set slot via html, see `app/feature/grid/utils.ts`
- Broked separated nested grids. [issue](https://github.com/gridstack/gridstack.js/issues/2554)
  - Couldn't figure out, see `app/widgets/container/content.vue`
- Broked vue provide/inject cause by manual render `h(vueNode, htmlElement)`
- Unmount vue node 
  - Broke [example](https://github.com/gridstack/gridstack.js/blob/master/demo/vue3js_dynamic-modern-renderCB.html) with fix `app/feature/grid/utils.ts`
  - Problem with delete on drop to the nested grid.
- Gridstack coudn't detect handler `.card-handler` if it's loads lazyly.

### Some additional topics
- [Reddit topic](https://www.reddit.com/r/vuejs/comments/1kruxhh/fighting_with_gridstack_to_create_an_actual/), with no answers yet


### Purpose of investigation

Make dashboard with customize widgets.\
It's fully work with single grid and rendering via `v-for`.\
But with additional grids and "modern" render abilyty - take some pain.

### Local dev

```bash
npm install
npm run dev
```

Open http://localhost:3000/workspace

In header click `Settings`, add some widgets
- `chart` and `table` works fine
- `container` behaves weird after drag in
  - I leave source code `app/widgets/container/content.vue` as-is, after several unsuccessful attempts