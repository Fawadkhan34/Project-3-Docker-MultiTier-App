output "instance_id" {
  value = aws_instance.devops_demo.id
}
output "public_ip" {
  value = aws_instance.devops_demo.public_ip
}
output "public_dns" {
  value = aws_instance.devops_demo.public_dns
}
output "security_group_id" {
  value = aws_security_group.devops_demo.id
}
