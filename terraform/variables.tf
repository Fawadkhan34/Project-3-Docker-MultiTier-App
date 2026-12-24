variable "aws_region" {
  type    = string
  default = "ap-southeast-2"
}
variable "instance_type" {
  type    = string
  default = "t3.micro"
}
variable "allowed_ssh_cidr" {
  description = "Your public IP in CIDR format, for example 203.0.113.10/32"
  type        = string
  validation {
    condition     = can(cidrhost(var.allowed_ssh_cidr, 0)) && var.allowed_ssh_cidr != "0.0.0.0/0"
    error_message = "Use your public IP with /32, not 0.0.0.0/0."
  }
}
variable "key_name" {
  type    = string
  default = null
}
