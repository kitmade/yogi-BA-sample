<script setup>
import ContactForm from './ContactForm.vue';

const services = [
  { title: 'Requirements gathering', text: 'Stakeholder interviews and workshops, turned into clear user stories and acceptance criteria.' },
  { title: 'Process mapping', text: 'As-is and to-be workflows that show where time is lost and what should change first.' },
  { title: 'Data and reporting', text: 'Defining the metrics that matter and specifying the reports your team will actually use.' },
  { title: 'Delivery support', text: 'Backlog refinement, test scenarios and user acceptance testing through to launch.' },
];

const steps = [
  { title: 'Discover', text: 'Understand your goals, users and constraints.' },
  { title: 'Define', text: 'Agree the problem, scope and priorities.' },
  { title: 'Deliver', text: 'Support your team until the change is live.' },
];
</script>

<template>
  <header class="nav wrap">
    <a class="logo" href="#">Clearpath Analysis</a>
    <nav aria-label="Main">
      <a href="#services">Services</a>
      <a href="#process">Process</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section class="hero wrap">
      <p class="eyebrow">Business analyst services</p>
      <h1>Turn unclear ideas into a plan your team can build.</h1>
      <p class="lead">We help you find the real problem, write down what is needed and keep delivery on track.</p>
      <a class="button" href="#contact">Book a consultation</a>
    </section>

    <section id="services" class="wrap">
      <h2>Services</h2>
      <ul class="cards services">
        <li v-for="service in services" :key="service.title">
          <h3>{{ service.title }}</h3>
          <p>{{ service.text }}</p>
        </li>
      </ul>
    </section>

    <section id="process" class="wrap">
      <h2>How we work</h2>
      <ol class="cards">
        <li v-for="(step, i) in steps" :key="step.title">
          <span class="number">{{ i + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <section id="contact" class="wrap contact">
      <h2>Tell us about your project</h2>
      <ContactForm />
    </section>
  </main>

  <footer class="wrap">Sample site. Clearpath Analysis is a placeholder name.</footer>
</template>
