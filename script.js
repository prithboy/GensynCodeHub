// Topic content (real info only, paraphrased from Gensyn sources)
const TOPICS = {
  "what-is-codeassist": {
    title: "What is CodeAssist?",
    body: `
      CodeAssist is an AI coding assistant developed by Gensyn that runs on your
      own machine. It is designed to be completely local and private, helping
      you practise short programming problems while training a model that learns
      from how you code rather than from a static, fixed dataset. Over time,
      the assistant adapts to your editing style, preferences and problem-
      solving patterns so it becomes a personal coding partner instead of a
      one-size-fits-all tool.
    `
  },

  "why-codeassist-exists": {
    title: "Why CodeAssist Exists",
    body: `
      Most coding tools are trained once on large datasets and then never adapt
      to the individual developer. CodeAssist explores a different paradigm:
      the assistant is updated from your own interactions. Each solution,
      refactor and correction produces learning signals, turning day-to-day
      coding into a small training loop. This demonstrates Gensyn's broader
      interest in "assistance learning", where the user effectively becomes the
      teacher and the system learns directly from behaviour instead of manual
      feedback labels.
    `
  },

  "how-codeassist-works": {
    title: "How CodeAssist Works",
    body: `
      CodeAssist opens in a local browser interface and presents focused,
      LeetCode-style challenges. You work through these problems in an editor
      with a test runner, while a local model observes every edit. After an
      episode, the model is fine-tuned on your keystrokes and final solutions,
      so its future suggestions move closer to your own reasoning style. All of
      this happens on your device: the training data and the updated weights
      are kept locally rather than being pushed to a remote service.
    `
  },

  "what-is-codezero": {
    title: "What is CodeZero?",
    body: `
      CodeZero is an extension of Gensyn's RL-Swarm framework that focuses on
      cooperative coding agents. It uses the same peer-to-peer, decentralised
      infrastructure as RL-Swarm, but the tasks are programming challenges
      rather than generic reinforcement-learning problems. The project is used
      to study how multiple agents can collaborate around code: proposing
      problems, attempting solutions and evaluating results across a distributed
      network.
    `
  },

  "roles-ecosystem": {
    title: "Roles in the Ecosystem",
    body: `
      CodeZero introduces three main roles around coding tasks.
      Proposers create programming challenges and can adjust their difficulty,
      ensuring the swarm always has useful work at different skill levels.
      Solvers pick up these challenges and generate candidate solutions, often
      called rollouts. Evaluators review solver submissions with a lightweight
      model that checks whether the response matches the problem requirements.
      Together, these roles form a loop where problems, solutions and feedback
      circulate through the network.
    `
  },

  "reward-system": {
    title: "How the Reward System Works",
    body: `
      Instead of executing every submitted program end-to-end, CodeZero uses a
      rule-driven model to assess solver outputs. The evaluator looks at the
      structure and content of a solution, checking whether it satisfies the
      task description and basic correctness criteria. Based on this assessment
      it assigns rewards, which are then used to update agent behaviour. This
      approach keeps evaluation relatively cheap and scalable while still
      providing meaningful training signals to the participants.
    `
  },

  "task-flow": {
    title: "How a Task Flows Through the Network",
    body: `
      A typical CodeZero cycle starts when a proposer publishes a new coding
      problem into the swarm. Solvers connected to the network observe this
      task and attempt to produce solutions. Their rollouts are sent to
      evaluators, which run rule-based checks and assign rewards according to
      quality and correctness. Those rewards update the learning process for
      agents, and task settings such as difficulty can be adjusted in response
      to how well the swarm is performing. The process then repeats with new
      or refined problems.
    `
  },

  "why-code-tasks": {
    title: "Why Code-Based Tasks?",
    body: `
      Programming problems are well suited for this kind of research because
      they are structured, deterministic and relatively easy to specify. A
      coding challenge can be described precisely, and candidate solutions can
      be inspected in a consistent way across many agents. That makes code a
      strong testbed for studying reasoning, collaboration and verification in
      decentralised systems compared with tasks that are more open-ended or
      subjective.
    `
  },

  "dev-join": {
    title: "How Developers Can Join",
    body: `
      Developers can participate in this ecosystem by running the open-source
      software published by Gensyn. For CodeAssist, the starting point is the
      official repository and the Testnet documentation, which describe system
      requirements, installation using Docker or a Python environment, and how
      to launch the local interface. For CodeZero and RL-Swarm, the docs show
      how to pull the code, start local nodes and connect to the wider swarm so
      that your machine can help generate or evaluate coding tasks.
    `
  },

  "vision-coding-agents": {
    title: "CodeZero, RL-Swarm & Gensyn's Vision",
    body: `
      RL-Swarm demonstrates how a decentralised network of agents can learn
      from each other over a gossip-style infrastructure. CodeZero adapts
      those ideas specifically to programming tasks, and CodeAssist explores
      how a local assistant can learn directly from one developer's workflow.
      Together they point toward a broader vision: coding agents that are both
      collaborative and verifiable, running across many devices while still
      respecting privacy and individual control over data and models.
    `
  }
};

// Modal logic
const modal = document.getElementById("topic-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalCloseBtn = modal.querySelector(".modal-close");
const backdrop = modal.querySelector(".modal-backdrop");

function openModal(topicKey) {
  const topic = TOPICS[topicKey];
  if (!topic) return;

  modalTitle.textContent = topic.title;
  modalBody.innerHTML = "";

  topic.body
    .trim()
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .forEach(paragraph => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      modalBody.appendChild(p);
    });

  modal.classList.remove("hidden");
  requestAnimationFrame(() => {
    modal.classList.add("visible");
  });
}

function closeModal() {
  modal.classList.remove("visible");
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 180);
}

// Wire up cards
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".topic-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const topicKey = card.getAttribute("data-topic");
      openModal(topicKey);
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", evt => {
    if (evt.key === "Escape" && modal.classList.contains("visible")) {
      closeModal();
    }
  });
});
