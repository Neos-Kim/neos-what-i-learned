---
outline: deep
---

# Learning Trajectory

::: info Prerequisites
- Basic command-line familiarity (Linux/Windows/Mac)
- Understanding of fundamental IT concepts (processes, networking, storage)
- A computer with at least 8GB RAM and virtualization enabled (optional but recommended)
:::

---

## Phase 1: Docker Fundamentals (Beginner)

**Goal:** Understand what containers are, install Docker, and run your first container.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 1.1 Introduction to Containerization | - What are containers? <br>- Containers vs. Virtual Machines <br>- Benefits of Docker | - None (conceptual) | [Docker Overview](https://docs.docker.com/get-started/overview/) |
| 1.2 Installing Docker | - Docker Desktop (Windows/Mac) <br>- Docker Engine on Linux <br>- Verify installation | - Install Docker <br>- Run `docker --version` <br>- Run `docker run hello-world` | [Install Docker](https://docs.docker.com/engine/install/) |
| 1.3 Docker Architecture | - Docker daemon, client, registries <br>- Images, containers, layers <br>- Basic workflow | - Explore `docker info` <br>- Understand CLI vs daemon | [Docker Architecture](https://docs.docker.com/get-started/overview/#docker-architecture) |
| 1.4 Working with Images | - Pulling images (`docker pull`) <br>- Listing images (`docker images`) <br>- Image tags <br>- Removing images | - Pull Ubuntu, Nginx images <br>- Explore different tags | [Docker Images](https://docs.docker.com/engine/reference/commandline/images/) |
| 1.5 Running Containers | - `docker run` basics (detached, interactive) <br>- Container lifecycle (start, stop, restart, rm) <br>- Inspecting containers (`docker ps`, `docker logs`) | - Run an interactive Ubuntu container <br>- Run a detached Nginx container <br>- View logs and stop containers | [`docker run` reference](https://docs.docker.com/engine/reference/run/) |

::: tip
**Estimated time:** 2–3 days (4–6 hours total)
:::

---

## Phase 2: Building Custom Images (Beginner–Intermediate)

**Goal:** Learn to create your own Docker images using Dockerfiles.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 2.1 Dockerfile Basics | - FROM, RUN, CMD, ENTRYPOINT <br>- Build context <br>- Building an image (`docker build`) | - Create a simple Dockerfile for a Python/Node.js app <br>- Build and run it | [Dockerfile reference](https://docs.docker.com/engine/reference/builder/) |
| 2.2 Layering and Caching | - How layers work <br>- Layer caching for faster builds <br>- Best practices for Dockerfile | - Modify a Dockerfile and observe build caching <br>- Optimize a Dockerfile | [Best practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/) |
| 2.3 Environment Variables and Arguments | - ENV vs ARG <br>- Passing build-time variables <br>- Using env vars in containers | - Create a Dockerfile that accepts a build argument <br>- Run container with custom env vars | [ARG and ENV](https://docs.docker.com/engine/reference/builder/#arg) |
| 2.4 Multi-stage Builds | - Why multi-stage? <br>- Reducing image size <br>- Build patterns (e.g., builder pattern) | - Convert a single-stage Dockerfile to multi-stage <br>- Compare image sizes | [Multi-stage builds](https://docs.docker.com/develop/develop-images/multistage-build/) |
| 2.5 Tagging and Pushing Images | - Tagging images locally <br>- Docker Hub and private registries <br>- `docker push` | - Tag an image and push to Docker Hub <br>- Pull from another machine | [Share images on Docker Hub](https://docs.docker.com/get-started/04_sharing_app/) |

::: tip
**Estimated time:** 3–4 days (6–8 hours)
:::

---

## Phase 3: Data Persistence & Storage (Intermediate)

**Goal:** Understand how to manage data in containers.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 3.1 Container Storage Basics | - Writable layer <br>- Ephemeral nature of containers <br>- Need for volumes | - Run a container, create a file, stop and remove it – file disappears | [Storage overview](https://docs.docker.com/storage/) |
| 3.2 Volumes | - Creating and managing volumes <br>- Mounting volumes into containers <br>- Volume drivers | - Create a volume and mount it to an Nginx container <br>- Persist web content | [Volumes](https://docs.docker.com/storage/volumes/) |
| 3.3 Bind Mounts | - Mounting host directories <br>- Use cases (development, config) <br>- Differences from volumes | - Use bind mount for live code reload during development <br>- Modify files from host and see changes in container | [Bind mounts](https://docs.docker.com/storage/bind-mounts/) |
| 3.4 tmpfs Mounts | - In-memory storage <br>- Use cases (sensitive data, temporary files) | - Run a container with tmpfs mount <br>- Verify data is not persisted | [tmpfs mounts](https://docs.docker.com/storage/tmpfs/) |
| 3.5 Backup and Restore | - Backing up volumes <br>- Restoring from backup | - Create a backup of a volume using a helper container | Community tutorials |

::: tip
**Estimated time:** 2–3 days (4–6 hours)
:::

---

## Phase 4: Networking in Docker (Intermediate)

**Goal:** Understand container networking, communication between containers, and external access.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 4.1 Docker Network Basics | - Network drivers (bridge, host, none) <br>- Default networks | - Inspect default networks (`docker network ls`) <br>- Run containers on different networks | [Networking overview](https://docs.docker.com/network/) |
| 4.2 Bridge Networks | - User-defined bridge networks <br>- Automatic DNS resolution <br>- Container-to-container communication | - Create a bridge network <br>- Run two containers on that network, ping by name | [Bridge network](https://docs.docker.com/network/bridge/) |
| 4.3 Host and None Networks | - Host network performance <br>- When to use none | - Run a container with `--net=host` <br>- Compare port binding behavior | [Host network](https://docs.docker.com/network/host/) |
| 4.4 Exposing Ports | - Publishing ports (`-p`) <br>- Port mapping to host | - Run a web app and access from browser via mapped port | [Container ports](https://docs.docker.com/config/containers/container-networking/) |
| 4.5 Container Network Models (CNM) | - How Docker implements networking <br>- Plugins and overlays (conceptual) | - Explore with `docker network inspect` | [CNM](https://github.com/docker/libnetwork) |

::: tip
**Estimated time:** 2–3 days (4–6 hours)
:::

---

## Phase 5: Docker Compose (Intermediate)

**Goal:** Manage multi-container applications with Docker Compose.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 5.1 Introduction to Compose | - What is Compose? <br>- docker-compose.yml structure <br>- Services, networks, volumes | - Write a simple Compose file for a web app + database | [Compose overview](https://docs.docker.com/compose/) |
| 5.2 Compose Commands | - `docker-compose up/down` <br>- `docker-compose logs`, `ps`, `exec` <br>- Building with Compose | - Start and stop the multi-container app <br>- View logs and run commands inside a service | [Compose CLI](https://docs.docker.com/compose/reference/) |
| 5.3 Environment Variables in Compose | - Using `.env` files <br>- Variable substitution <br>- `environment` vs `env_file` | - Parameterize your Compose file with env vars | [Environment variables in Compose](https://docs.docker.com/compose/environment-variables/) |
| 5.4 Compose Networking | - Automatic network creation <br>- Service discovery via service name | - Verify that services can communicate using service names | [Networking in Compose](https://docs.docker.com/compose/networking/) |
| 5.5 Compose for Development vs Production | - Override files <br>- Profiles <br>- Best practices | - Create separate dev and prod override files | [Compose in production](https://docs.docker.com/compose/production/) |
| 5.6 Project: Full-stack app with Compose | - Example: WordPress + MySQL, or React + Node + MongoDB | - Build a complete application stack using Compose | [Sample apps](https://github.com/docker/awesome-compose) |

::: tip
**Estimated time:** 4–5 days (8–10 hours)
:::

---

## Phase 6: Docker in Development & Production (Intermediate–Advanced)

**Goal:** Learn best practices for using Docker in real-world scenarios.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 6.1 Docker for Development | - Using bind mounts for live reload <br>- Debugging inside containers <br>- Development-specific images | - Set up a development environment with hot reload | [Use containers for development](https://docs.docker.com/language/) |
| 6.2 Docker for Testing | - Isolated test environments <br>- Running tests in CI pipelines | - Create a test script that runs in a container | [Docker in CI](https://docs.docker.com/ci-cd/) |
| 6.3 Optimizing Images for Production | - Minimize layers <br>- Use slim/base images <br>- Security scanning | - Analyze image with `docker scan` or Trivy <br>- Reduce image size | [Docker security scanning](https://docs.docker.com/engine/scan/) |
| 6.4 Logging and Monitoring | - Logging drivers <br>- Container logs with `docker logs` <br>- Integrating with ELK/Prometheus | - Configure a container to use `json-file` or `syslog` driver <br>- View logs | [Configure logging drivers](https://docs.docker.com/config/containers/logging/configure/) |
| 6.5 Resource Constraints | - Limiting CPU and memory <br>- Understanding `docker stats` <br>- OOM killer | - Run containers with memory/cpu limits <br>- Monitor with `docker stats` | [Resource constraints](https://docs.docker.com/config/containers/resource_constraints/) |

::: tip
**Estimated time:** 3–4 days (6–8 hours)
:::

---

## Phase 7: Docker Security (Advanced)

**Goal:** Understand security best practices and how to secure Docker environments.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 7.1 Security Overview | - Attack surface <br>- Docker daemon security <br>- Container isolation (namespaces, cgroups) | - Explore namespaces with `lsns` (on Linux) | [Docker security](https://docs.docker.com/engine/security/) |
| 7.2 Image Security | - Trusted base images <br>- Vulnerability scanning <br>- Content trust (Docker Notary) | - Enable Docker Content Trust <br>- Scan an image | [Docker Content Trust](https://docs.docker.com/engine/security/trust/) |
| 7.3 Runtime Security | - Running containers as non-root <br>- Dropping capabilities <br>- Read-only root filesystem | - Create a Dockerfile that runs as non-root <br>- Run a container with limited capabilities | [Runtime security](https://docs.docker.com/engine/security/security/#runtime-security) |
| 7.4 Secrets Management | - Using Docker secrets (Swarm) <br>- Alternatives (Hashicorp Vault, environment files) | - (If Swarm) Create and use a secret <br>- Or use bind-mounted secrets | [Manage sensitive data](https://docs.docker.com/engine/swarm/secrets/) |
| 7.5 Security Benchmarks | - Docker Bench Security <br>- CIS benchmarks | - Run Docker Bench Security and review findings | [Docker Bench](https://github.com/docker/docker-bench-security) |

::: tip
**Estimated time:** 3–4 days (6–8 hours)
:::

---

## Phase 8: Orchestration with Docker Swarm (Advanced)

**Goal:** Learn basic container orchestration using Docker's native swarm mode.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 8.1 Introduction to Swarm | - Swarm mode overview <br>- Managers and workers <br>- Raft consensus | - Initialize a single-node swarm (`docker swarm init`) | [Swarm mode overview](https://docs.docker.com/engine/swarm/) |
| 8.2 Services and Tasks | - Deploying services <br>- Replicated vs global services <br>- Scaling services | - Deploy an Nginx service with 3 replicas <br>- Scale up/down | [Deploy services](https://docs.docker.com/engine/swarm/services/) |
| 8.3 Swarm Networking | - Overlay networks <br>- Routing mesh (ingress) <br>- Service discovery | - Create an overlay network <br>- Deploy services across it | [Swarm networking](https://docs.docker.com/network/overlay/) |
| 8.4 Stacks and Compose | - Deploying a stack from a Compose file <br>- `docker stack deploy` | - Convert a Compose app to a stack and deploy to swarm | [Deploy a stack](https://docs.docker.com/engine/swarm/stack-deploy/) |
| 8.5 Rolling Updates and Rollbacks | - Update strategies <br>- Health checks <br>- Rollback on failure | - Perform a rolling update of a service <br>- Trigger a rollback | [Update a service](https://docs.docker.com/engine/swarm/swarm-tutorial/rolling-update/) |
| 8.6 Swarm Security | - Secrets in Swarm <br>- Encrypted networks <br>- RBAC (swarm join tokens) | - Create and use Docker secrets in a service | [Swarm security](https://docs.docker.com/engine/swarm/secrets/) |

::: tip
**Estimated time:** 4–5 days (8–10 hours)
:::

---

## Phase 9: Introduction to Kubernetes (Advanced – Optional but Recommended)

**Goal:** Understand how Kubernetes extends container orchestration beyond Swarm.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 9.1 Kubernetes vs Swarm | - High-level comparison <br>- When to use which | - Conceptual only | [Kubernetes vs Swarm](https://www.docker.com/blog/docker-swarm-vs-kubernetes/) |
| 9.2 Kubernetes Basics | - Pods, deployments, services <br>- kubectl basics <br>- Minikube or kind | - Install Minikube/kind <br>- Deploy a simple nginx pod | [Kubernetes Basics](https://kubernetes.io/docs/tutorials/kubernetes-basics/) |
| 9.3 Running Docker Containers in K8s | - Container images <br>- YAML manifests <br>- Port mapping | - Write a deployment YAML and expose with a service | [K8s deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) |
| 9.4 K8s Volumes and ConfigMaps | - Persistent volumes <br>- ConfigMaps and secrets | - Mount a ConfigMap as environment variables or volume | [Configure a Pod](https://kubernetes.io/docs/tasks/configure-pod-container/) |
| 9.5 Helm Basics | - What is Helm? <br>- Charts, repositories, releases | - Install a Helm chart (e.g., WordPress) | [Helm](https://helm.sh/docs/) |

::: tip
**Estimated time:** 5–7 days (10–14 hours)
:::

---

## Phase 10: Advanced Docker Internals & Performance (Expert)

**Goal:** Deep dive into Docker internals, performance tuning, and contributing.

| Module | Topics | Hands-On Tasks | Resources |
|--------|--------|----------------|-----------|
| 10.1 Docker Internals | - runc, containerd, shim <br>- OCI specifications <br>- Namespaces and cgroups deep dive | - Explore /sys/fs/cgroup on Linux <br>- Use `runc` directly | [Docker architecture deep dive](https://www.docker.com/blog/docker-container-architecture/) |
| 10.2 Image Internals | - Image manifest <br>- Layers and content-addressable storage <br>- Building images without Docker (jib, buildah) | - Inspect an image with `docker image inspect` <br>- Use `dive` to analyze layers | [Image specification](https://github.com/opencontainers/image-spec) |
| 10.3 Performance Tuning | - Storage drivers (overlay2, devicemapper) <br>- Network performance <br>- Tuning daemon options | - Change Docker storage driver (if possible) <br>- Run benchmarks | [Performance tuning](https://docs.docker.com/config/daemon/) |
| 10.4 Debugging and Troubleshooting | - `docker events`, `docker system df` <br>- Debugging containers with `nsenter` <br>- Common issues and solutions | - Simulate a container that hangs and debug | [Troubleshooting](https://docs.docker.com/config/daemon/) |
| 10.5 Extending Docker | - Docker API <br>- Writing Docker plugins <br>- Contributing to Docker open source | - Try a simple API call with curl <br>- Explore plugin SDK | [Docker API](https://docs.docker.com/engine/api/) |
| 10.6 CI/CD Integration | - Docker in Jenkins/GitLab CI <br>- Building and pushing images in pipelines <br>- Caching strategies | - Set up a simple CI pipeline that builds and pushes an image | [Docker + CI/CD](https://docs.docker.com/ci-cd/) |

::: tip
**Estimated time:** 5–6 days (10–12 hours)
:::

---

## Phase 11: Capstone Projects (Expert)

**Goal:** Apply all knowledge in realistic projects.

| Project | Description | Key Concepts Covered |
|---------|-------------|----------------------|
| 1. Microservices Application | Build a multi-service app (e.g., online store) with frontend, backend, database, cache, and message queue. Use Docker Compose for dev, Swarm or K8s for prod. | Compose, networking, volumes, orchestration, secrets |
| 2. Custom Docker Registry | Set up a private Docker registry with authentication, TLS, and garbage collection. | Registries, security, certificates |
| 3. CI/CD Pipeline with Docker | Create a full pipeline: code commit triggers build, test, and deployment to a staging environment. | CI/CD, Docker in CI, orchestration |
| 4. Docker Security Hardening | Take an existing vulnerable application and apply security best practices: non-root, read-only fs, capability dropping, image scanning. | Security, Dockerfile best practices |
| 5. Contribute to an Open Source Project | Pick a Docker-related project (e.g., Moby, Compose) and contribute a small fix or documentation. | Community, internals |

::: tip
**Estimated time:** 2–3 weeks (depending on pace)
:::

---

## Additional Resources

- **Official Documentation**: [docs.docker.com](https://docs.docker.com/)
- **Books**: "Docker Deep Dive" by Nigel Poulton, "The Docker Book" by James Turnbull
- **Online Courses**: Docker Mastery (Udemy), A Cloud Guru, Coursera
- **Labs**: Play with Docker (labs.play-with-docker.com), Katacoda scenarios
- **Community**: Docker Community Slack, Stack Overflow, Reddit r/docker

---

## Suggested Study Plan

| Week | Focus |
|------|-------|
| 1 | Phases 1–2 (Fundamentals, Images) |
| 2 | Phases 3–4 (Storage, Networking) |
| 3 | Phases 5–6 (Compose, Dev/Prod) |
| 4 | Phase 7 (Security) |
| 5 | Phase 8 (Swarm) |
| 6 | Phase 9 (Kubernetes intro) |
| 7 | Phase 10 (Advanced Internals) |
| 8+ | Phase 11 (Projects) |

::: tip
Adjust based on your pace. The key to expertise is consistent practice and building real projects. Good luck on your Docker journey!
:::
