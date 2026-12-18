---
layout: default
title: Game Design and App Development Curriculum Overview
permalink: /gdad/
tags:
  - gdad
---

{% for unit in site.data.gdad_units[page.collection] %}
{% if unit.title contains 'menu' %}{{ unit.content | markdownify }}{% endif %}
{% endfor %}

{% for unit in site.data.gdad_units[page.collection] %}
{% if unit.heading %}
{{ unit.heading | markdownify }}
{% endif %}
{% if unit.file %}
{% assign unit_doc = site.gdad | where: "relative_path", unit.file | first %}
{% if unit_doc %}
{{ unit_doc.content | markdownify }}
{% endif %}
{% else %}
{% unless unit.title contains 'menu' %}
{{ unit.content | markdownify }}
{% endunless %}
{% endif %}
{% endfor %}
