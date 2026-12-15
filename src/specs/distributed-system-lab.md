I'm building a distributed system in my homelab so I can run controlled experiments on replication, consistency, caching and failure.

## Built so far

- Disposable virtual machines provisioned with Terraform, Ansible and cloud-init on Debian and KVM.
- A single Go API running in the lab.

## In progress

I'm putting a load balancer in front of multiple replicas of the Go API. The next question is how to share session state across those replicas.

## Planned experiments

- Database replication and consistency
- Cache invalidation
- Background workers and fault injection
