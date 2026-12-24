#!/usr/bin/env bash
set -u
echo "DevOps Semester Project Verification - Fawad Shaukat FA23-BCS-163"
echo "Date: $(date)"
echo "== Git =="
git status --short || true
git log --oneline -5 || true
echo "== Versions =="
git --version || true
docker --version || true
docker compose version || true
kubectl version --client || true
ansible --version | head -1 || true
terraform version | head -1 || true
echo "== Docker Compose =="
sudo docker compose ps || true
echo "== App checks =="
curl -I --max-time 10 http://localhost || true
curl --max-time 10 http://localhost:5000/health || true
echo
echo "== Kubernetes =="
kubectl get nodes -o wide || true
kubectl get pods -A || true
kubectl get svc -A || true
kubectl get pvc -A || true
echo "== Monitoring =="
kubectl get pods -n monitoring || true
kubectl get svc -n monitoring || true
echo "== Jenkins =="
systemctl is-active jenkins || true
echo "Verification complete. Do not share passwords or tokens."
