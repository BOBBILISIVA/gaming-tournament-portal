Kubernetes deployment for Gaming Tournament Portal

Overview
--------
This folder contains minimal Kubernetes manifests for running the Gaming Tournament Portal on a Kubernetes cluster.

Notes before deploying
----------------------
- You must build and push the backend and frontend images to a container registry (GHCR, Docker Hub, etc.) and update the image names in the manifests (backend-deployment.yaml and frontend-deployment.yaml).
- Secrets: `k8s/secrets.yaml` contains placeholders. You should either edit it and apply, or create secrets with `kubectl create secret generic`.
- The ingress uses host `tournament.local`. For local clusters (minikube/kind), add this host to your hosts file pointing to the cluster IP or use `minikube tunnel` / load balancer.

Quick deploy steps (example, local cluster like minikube)
--------------------------------------------------------
1) Build and push images (example using GHCR):

```powershell
# from project root - backend
cd backend
mvn clean package -DskipTests
# build docker image (adjust tag)
docker build -f ../docker/Dockerfile.backend -t ghcr.io/<USERNAME>/gaming-tournament-portal-backend:latest ..
# push to registry (use ghcr or dockerhub)
docker push ghcr.io/<USERNAME>/gaming-tournament-portal-backend:latest

# frontend
cd ../frontend
npm ci
npm run build
# build frontend image (uses Dockerfile.frontend)
docker build -f ../docker/Dockerfile.frontend -t ghcr.io/<USERNAME>/gaming-tournament-portal-frontend:latest ..
docker push ghcr.io/<USERNAME>/gaming-tournament-portal-frontend:latest
```

2) Create namespace and secrets (or edit k8s/secrets.yaml and apply):

```powershell
kubectl apply -f k8s/namespace.yaml
kubectl create secret generic tournament-secrets --namespace=tournament \
  --from-literal=DB_ROOT_PASSWORD='Siva@2005' \
  --from-literal=DB_USERNAME='tournament_user' \
  --from-literal=DB_PASSWORD='tournament_pass' \
  --from-literal=JWT_SECRET='change-me-to-secure-random' \
  --from-literal=REDIS_PASSWORD=''
```

3) Apply core manifests:

```powershell
kubectl apply -f k8s/mysql-pvc.yaml
kubectl apply -f k8s/mysql-deployment.yaml
kubectl apply -f k8s/redis-deployment.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/ingress.yaml
```

4) Verify

```powershell
kubectl get pods -n tournament
kubectl get svc -n tournament
kubectl logs deploy/tournament-backend -n tournament
```

5) Access
- If using minikube you can run `minikube tunnel` and add `tournament.local` to your hosts file mapping to minikube IP.
- Or port-forward services for quick local testing:

```powershell
kubectl port-forward svc/tournament-backend 9090:9090 -n tournament
kubectl port-forward svc/tournament-frontend 8080:80 -n tournament
# then open http://localhost:8080
```

Production notes
----------------
- Use a proper image registry and immutable tags.
- Use Kubernetes Secrets managed by your cloud provider or External Secret operator.
- Configure resource requests/limits and autoscaling (HPA).
- Use a managed database if possible instead of running MySQL in-cluster.
- Use TLS for ingress and a valid certificate.

If you want, I can:
- Create a GitHub Actions workflow that builds images and deploys to the cluster automatically.
- Replace placeholder image names with actual GHCR/Docker Hub image names if you give me the registry/user.
- Convert the manifests into a Helm chart for easier configuration.
