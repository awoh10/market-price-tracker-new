package main

import rego.v1

# Rule 1: Reject privileged containers
deny contains msg if {
  input.kind == "Deployment"
  some container in input.spec.template.spec.containers
  container.securityContext.privileged == true
  msg := sprintf("SECURITY VIOLATION: Container '%v' must not run in privileged mode.", [container.name])
}

# Rule 2: Require CPU limits
deny contains msg if {
  input.kind == "Deployment"
  some container in input.spec.template.spec.containers
  not container.resources.limits.cpu
  msg := sprintf("RELIABILITY VIOLATION: Container '%v' must define a CPU limit.", [container.name])
}

# Rule 3: Require Memory limits
deny contains msg if {
  input.kind == "Deployment"
  some container in input.spec.template.spec.containers
  not container.resources.limits.memory
  msg := sprintf("RELIABILITY VIOLATION: Container '%v' must define a memory limit.", [container.name])
}
