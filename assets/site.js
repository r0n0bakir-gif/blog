(function () {
  "use strict";

  const storageKey = "mnemosyne-custom-posts";
  const basePosts = {
    1: {
      id: 1,
      category: "Essays",
      date: "14 March 2025",
      shortDate: "14 Mar 2025",
      readtime: "8 min read",
      cardReadtime: "8 min",
      tag: "Essay",
      title: "The Exhaustion is the Point: Notes on Capitalism and the Performance of Productivity",
      excerpt: "We are told, from a very young age, that hard work is a virtue. Not just useful — virtuous. The tired person is the worthy person. I want to push back on this, carefully and with some anger.",
      body: `<p>We are told, from a very young age, that hard work is a virtue. Not just useful &mdash; <em>virtuous</em>. Morally good. The tired person is the worthy person. I want to push back on this, carefully and with some anger.</p>
<p>There is a concept in Marxist theory &mdash; the alienation of labour &mdash; that describes the way workers become estranged from the products of their work, from the process itself, and eventually from each other and themselves. Marx wrote about factory workers in the nineteenth century, but I find myself thinking about it every time I watch someone apologise for not responding to an email fast enough, or see a student describe their exhaustion like a badge of honour.</p>
<p>The logic of capitalism is not simply that you work to survive. It is that you <em>are</em> your work. Your worth &mdash; as a person, as a citizen, as someone who deserves rest, healthcare, love &mdash; is contingent on your productivity. The person who cannot be productive is not just inconvenient to the economy. They become, in this logic, morally suspect.</p>
<p>This is not accidental. The exhaustion is the point. A workforce too tired to think critically, too precarious to organise, too individually anxious to imagine collective alternatives &mdash; that is not a bug. That is a feature.</p>
<p>I don't want to romanticise laziness, or pretend rest is a radical act in itself (it isn't, really, not when the structure remains). But I do want to name something: the shame we feel when we are not productive is not natural. It was cultivated. Installed in us. And recognising that &mdash; sitting with that recognition &mdash; seems like the beginning of something.</p>
<p>When I'm tired, I try to ask: tired from what? Tired in service of what? Tired because I chose to pour energy into something I believe in, or tired because I was told I had no choice? The answers matter. They don't solve anything. But they matter.</p>`
    },
    2: {
      id: 2,
      category: "Novel Reviews",
      date: "2 February 2025",
      shortDate: "2 Feb 2025",
      readtime: "5 min read",
      cardReadtime: "5 min",
      tag: "Novel Review",
      title: "Re:Zero and the Weight of Dying Over and Over",
      excerpt: "I came to Re:Zero expecting a power fantasy. I left it feeling slightly haunted — and unsure whether Subaru Natsuki is the most sympathetic protagonist I've encountered or a case study in learned helplessness.",
      body: `<p>I came to <em>Re:Zero</em> expecting a power fantasy. The isekai genre trains you to expect that &mdash; the ordinary boy who becomes extraordinary, who acquires strength and narrative centrality by virtue of having been transported to a world where the rules are now in his favour.</p>
<p><em>Re:Zero</em> gives you something stranger. Subaru Natsuki does get a power, of sorts: Return by Death, the ability to reset to a checkpoint when he dies. But the series is almost perversely committed to making this as horrible as possible. The deaths are not glorious. The resets are not clean. Subaru remembers everything. The trauma accumulates even as the timeline resets around him.</p>
<p>What I found unexpectedly moving &mdash; and unexpectedly uncomfortable &mdash; is the way the series handles Subaru's psychology. He does not become stoic and strategic through suffering. He breaks. Several times, visibly, messily. There is a sequence in the second arc where his mental collapse is rendered with a seriousness that I was not prepared for from a light novel.</p>
<p>The series is not without its problems. The female characters exist primarily in relation to Subaru's emotional arc, and Emilia in particular is more symbol than person for much of the early story. Rem &mdash; who became famous for a reason &mdash; is vividly realised in ways Emilia is not, which says something uncomfortable about what the narrative finds interesting.</p>
<p>But. The core question the series is asking &mdash; <em>what does it cost to keep trying, and at what point does perseverance become pathology?</em> &mdash; is a real one. I've been thinking about it for weeks. That seems like enough.</p>
<p><strong>Rating:</strong> 4 / 5 &mdash; haunting, uneven, and worth it.</p>`
    },
    3: {
      id: 3,
      category: "Personal",
      date: "19 January 2025",
      shortDate: "19 Jan 2025",
      readtime: "4 min read",
      cardReadtime: "4 min",
      tag: "Personal",
      title: "On Learning German at Twenty and the Strange Intimacy of a New Language",
      excerpt: "There is a particular kind of humility involved in not being able to say what you mean. In German class, I become younger — smaller, fumbling, earnest in a way I've mostly forgotten how to be.",
      body: `<p>There is a particular kind of humility involved in not being able to say what you mean. In German class, I become younger &mdash; smaller, fumbling, earnest in a way I've mostly forgotten how to be.</p>
<p>My first language is Turkish. My second is English, which I've spoken fluently for long enough that I've mostly lost the memory of not being able to. I know what it feels like to live inside a language &mdash; to dream in it, to think through it without noticing, to reach for a word and find it already there. German is not like that. German is a language I am still building a house in, and right now the house has scaffolding and exposed beams and walls I keep bumping into.</p>
<p>And yet. There is something I love about it. The way German builds meaning through compounding &mdash; <em>Schadenfreude</em>, <em>Weltschmerz</em>, <em>Fernweh</em> (the ache for faraway places, which I had always felt and never had a single word for). There is a generosity in a language that makes room for concepts by simply pressing words together until something new exists.</p>
<p>Learning a language is also, quietly, an act of becoming. Not a different person &mdash; but a person with more rooms. I am not German, and I am not trying to be. But I am someone who is learning to think in a third way, and that feels like it matters, even when I conjugate everything wrong and my teacher's expression goes carefully neutral.</p>
<p>I'm somewhere between B2 and C1 now, which means I understand almost everything and can say most things &mdash; but the gap between <em>almost</em> and <em>everything</em> is still, sometimes, a whole conversation. I'm learning to be comfortable in that gap. I'm learning that the gap is part of it.</p>`
    }
  };

  const builtInOrder = [1, 2, 3];
  const posts = { ...basePosts };
  let customOrder = [];
  let cat = "all";

  function getPostOrder() {
    return [...customOrder, ...builtInOrder];
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setDateColumn() {
    const dateColumn = document.getElementById("mast-date-col");

    if (!dateColumn) {
      return;
    }

    const now = new Date();
    dateColumn.innerHTML =
      now.toLocaleDateString("en-GB", { weekday: "long" }) +
      " &middot; " +
      now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function setThemeLabel() {
    const button = document.getElementById("tbtn");

    if (!button) {
      return;
    }

    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    button.textContent = dark ? "\u25CF Dark mode" : "\u25CB Light mode";
  }

  function getTagForCategory(category) {
    if (category === "Novel Reviews") {
      return "Novel Review";
    }

    if (category === "Personal") {
      return "Personal";
    }

    return "Essay";
  }

  function formatLongDate(date) {
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function formatShortDate(date) {
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function paragraphizeBody(text) {
    const paragraphs = text
      .trim()
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\n+/g, "<br>"))
      .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/&lt;br&gt;/g, "<br>")}</p>`);

    return paragraphs.join("");
  }

  function cardMarkup(post) {
    return `
<article class="post-card" data-category="${escapeHtml(post.category)}" data-id="${post.id}" onclick="openPost(${post.id})">
  <div class="post-card-inner">
    <div class="p-meta">
      <span class="p-tag">${escapeHtml(post.tag)}</span>
      <span class="p-sep">/</span>
      <span class="p-date">${escapeHtml(post.shortDate)}</span>
      <span class="p-sep">/</span>
      <span class="p-rt">${escapeHtml(post.cardReadtime)}</span>
    </div>
    <h2 class="p-title">${escapeHtml(post.title)}</h2>
    <p class="p-excerpt">${escapeHtml(post.excerpt)}</p>
    <div class="p-cta">Read ${post.category === "Novel Reviews" ? "review" : post.category === "Personal" ? "post" : "essay"}</div>
  </div>
  <div class="post-accent-bar"></div>
</article>`;
  }

  function renderPostList() {
    const list = document.querySelector(".post-list");

    if (!list) {
      return;
    }

    list.innerHTML = getPostOrder()
      .map((id) => posts[id])
      .filter(Boolean)
      .map(cardMarkup)
      .join("");

    applyFilters();
    updateCategoryCounts();
  }

  function updateCategoryCounts() {
    const counts = {
      Essays: 0,
      "Novel Reviews": 0,
      Personal: 0
    };

    getPostOrder().forEach((id) => {
      const post = posts[id];
      if (post && counts[post.category] !== undefined) {
        counts[post.category] += 1;
      }
    });

    document.querySelectorAll(".sb-cat").forEach((item) => {
      const label = item.querySelector(".sb-cat-name")?.textContent?.trim();
      const countNode = item.querySelector(".sb-cat-n");
      if (label && countNode && counts[label] !== undefined) {
        countNode.textContent = String(counts[label]);
      }
    });
  }

  function openPost(id) {
    const post = posts[id];
    const container = document.getElementById("post-full");

    if (!post || !container) {
      return;
    }

    container.innerHTML = `
<button class="back-btn" onclick="closePost()">&larr; Back to posts</button>
<div class="fp-kicker">${escapeHtml(post.category)}</div>
<h1 class="fp-title">${escapeHtml(post.title)}</h1>
<div class="fp-meta">
  <span>${escapeHtml(post.date)}</span><span class="sep">&middot;</span><span>${escapeHtml(post.readtime)}</span>
</div>
<div class="post-body">${post.body}</div>`;

    document.getElementById("feed-view")?.classList.add("off");
    const hero = document.getElementById("hero");
    if (hero) {
      hero.style.display = "none";
    }

    container.classList.add("on");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closePost() {
    document.getElementById("feed-view")?.classList.remove("off");
    const hero = document.getElementById("hero");
    if (hero) {
      hero.style.display = "";
    }

    const container = document.getElementById("post-full");
    if (!container) {
      return;
    }

    container.classList.remove("on");
    container.innerHTML = "";
  }

  function showFeed() {
    closePost();
    filterCategory("all");
  }

  function applyFilters() {
    const input = document.getElementById("search-input");
    const noResults = document.getElementById("no-results");
    const query = input ? input.value.trim().toLowerCase() : "";
    let visible = 0;

    document.querySelectorAll(".post-card").forEach((card) => {
      const show =
        (cat === "all" || card.dataset.category === cat) &&
        (!query || card.innerText.toLowerCase().includes(query));

      card.classList.toggle("hidden", !show);

      if (show) {
        visible += 1;
      }
    });

    if (noResults) {
      noResults.style.display = visible ? "none" : "block";
    }
  }

  function filterCategory(category) {
    cat = category;
    const input = document.getElementById("search-input");
    if (input) {
      input.value = "";
    }

    const labels = {
      all: "Latest Posts",
      Essays: "Essays",
      "Novel Reviews": "Novel Reviews",
      Personal: "Personal"
    };

    const sectionLabel = document.getElementById("sec-label");
    if (sectionLabel) {
      sectionLabel.textContent = labels[category] || "Posts";
    }

    ["all", "Essays", "Novel Reviews", "Personal"].forEach((key) => {
      document.getElementById("nav-" + key)?.classList.toggle("active", key === category);
      document.getElementById("filter-" + key)?.classList.toggle("active", key === category);
    });

    applyFilters();
  }

  function handleSearch() {
    applyFilters();
  }

  function toggleTheme() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    setThemeLabel();
  }

  function getComposerElements() {
    return {
      shell: document.getElementById("composer-shell"),
      form: document.getElementById("composer-form"),
      title: document.getElementById("post-title"),
      category: document.getElementById("post-category"),
      readtime: document.getElementById("post-readtime"),
      excerpt: document.getElementById("post-excerpt"),
      body: document.getElementById("post-body-input")
    };
  }

  function openComposer() {
    const { shell, form, title } = getComposerElements();

    if (!shell || !form || !title) {
      return;
    }

    shell.hidden = false;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => title.focus(), 0);
  }

  function closeComposer() {
    const { shell } = getComposerElements();

    if (!shell) {
      return;
    }

    shell.hidden = true;
    document.body.style.overflow = "";
  }

  function getNextId() {
    return Math.max(...Object.keys(posts).map((key) => Number(key))) + 1;
  }

  function saveCustomPosts() {
    const savedPosts = customOrder.map((id) => posts[id]).filter(Boolean);
    window.localStorage.setItem(storageKey, JSON.stringify(savedPosts));
  }

  function loadCustomPosts() {
    try {
      const raw = window.localStorage.getItem(storageKey);

      if (!raw) {
        return;
      }

      const savedPosts = JSON.parse(raw);
      if (!Array.isArray(savedPosts)) {
        return;
      }

      savedPosts.forEach((post) => {
        if (!post || typeof post.id !== "number") {
          return;
        }

        posts[post.id] = post;
        customOrder.push(post.id);
      });
    } catch (error) {
      return;
    }
  }

  function publishPost(event) {
    event.preventDefault();

    const fields = getComposerElements();
    const title = fields.title.value.trim();
    const category = fields.category.value;
    const readtimeValue = fields.readtime.value.trim();
    const excerpt = fields.excerpt.value.trim();
    const bodyInput = fields.body.value.trim();

    if (!title || !readtimeValue || !excerpt || !bodyInput) {
      return;
    }

    const now = new Date();
    const id = getNextId();
    const cleanReadtime = /read$/i.test(readtimeValue) ? readtimeValue : `${readtimeValue} read`;

    const post = {
      id,
      category,
      date: formatLongDate(now),
      shortDate: formatShortDate(now),
      readtime: cleanReadtime,
      cardReadtime: readtimeValue,
      tag: getTagForCategory(category),
      title,
      excerpt,
      body: paragraphizeBody(bodyInput)
    };

    posts[id] = post;
    customOrder.unshift(id);
    saveCustomPosts();
    renderPostList();
    fields.form.reset();
    fields.category.value = "Essays";
    closeComposer();
    showFeed();
    openPost(id);
  }

  function bindComposer() {
    const { form, shell } = getComposerElements();

    if (!form || !shell) {
      return;
    }

    form.addEventListener("submit", publishPost);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !shell.hidden) {
        closeComposer();
      }
    });
  }

  window.openPost = openPost;
  window.closePost = closePost;
  window.showFeed = showFeed;
  window.filterCategory = filterCategory;
  window.handleSearch = handleSearch;
  window.toggleTheme = toggleTheme;
  window.openComposer = openComposer;
  window.closeComposer = closeComposer;

  document.addEventListener("DOMContentLoaded", function () {
    loadCustomPosts();
    renderPostList();
    setDateColumn();
    setThemeLabel();
    bindComposer();
  });
})();
