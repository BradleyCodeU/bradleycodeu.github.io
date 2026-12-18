---
layout: default
title: A.I. & Cloud Computing Curriculum Overview
permalink: /aicc/
tags:
  - aicc
---

{% for unit in site.data.aicc_units[page.collection] %}
{% if unit.title contains 'menu' %}{{ unit.content | markdownify }}{% endif %}
{% endfor %}

{% for unit in site.data.aicc_units[page.collection] %}
{% if unit.heading %}
{{ unit.heading | markdownify }}
{% endif %}
{% if unit.file %}
{% assign unit_doc = site.aicc | where: "relative_path", unit.file | first %}
{{ unit_doc.content | markdownify }}
{% else %}
{% unless unit.title contains 'menu' %}
{{ unit.content | markdownify }}
{% endunless %}
{% endif %}
{% endfor %}

