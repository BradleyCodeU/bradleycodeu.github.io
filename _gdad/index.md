---
layout: default
title: Game Design and App Development Curriculum Overview
permalink: /gdad/
tags:
  - gdad
---
{% for unit in site.data.gdad_units[page.collection] %}
  {% if unit.title == 'menu1' %}{{ unit.content | markdownify }}{% endif %}
  {% if unit.title == 'menu2' %}{{ unit.content | markdownify }}{% endif %}
{% endfor %}

{% for unit in site.data.gdad_units[page.collection] %}
  {% if unit.heading %}
    {{ unit.heading | markdownify }}
  {% endif %}
  {% if unit.file %}
    {% assign unit_doc = site.gdad_units | where: "relative_path", unit.file | first %}
    {{ unit_doc.content | markdownify }}
  {% else %}
    {{ unit.content | markdownify }}
  {% endif %}
{% endfor %}

