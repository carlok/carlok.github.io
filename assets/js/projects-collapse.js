// Collapse the projects page into one group per category, closed by default.
//
// The headings stay plain `## Category` in projects.md because scripts/sort_projects.py
// reorders items within each category by GitHub push recency every day — turning them into
// markup in the source would leave the sorter with nothing to match. This runs after the
// page is parsed instead, so the source stays machine-organisable and the reading
// experience is a list of closed groups.
//
// Progressive enhancement: with JS off, every project is visible as before.
(function () {
  function group(heading) {
    var details = document.createElement('details');
    details.className = 'project-group';

    var summary = document.createElement('summary');
    var title = document.createElement('span');
    title.className = 'project-group-title';
    title.innerHTML = heading.innerHTML;
    var count = document.createElement('span');
    count.className = 'project-group-count';
    summary.appendChild(title);
    summary.appendChild(count);
    details.appendChild(summary);

    var body = document.createElement('div');
    body.className = 'project-group-body';
    var node = heading.nextSibling;
    while (node && !(node.nodeType === 1 && node.tagName === 'H2')) {
      var next = node.nextSibling;
      body.appendChild(node);
      node = next;
    }
    details.appendChild(body);

    var items = body.querySelectorAll('li').length;
    count.textContent = items ? '(' + items + ')' : '';
    heading.parentNode.insertBefore(details, heading);
    heading.remove();
  }

  function run() {
    var root = document.querySelector('main.content');
    if (!root) return;
    Array.prototype.slice.call(root.querySelectorAll('h2')).forEach(group);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
