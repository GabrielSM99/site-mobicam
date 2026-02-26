<?php
/**
 * Script de Envio de E-mail - Mobicam
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    
    $nome     = strip_tags($data['nome'] ?? 'Não informado');
    $empresa  = strip_tags($data['empresa'] ?? 'Não informada');
    $email    = strip_tags($data['email'] ?? 'Não informado');
    $telefone = strip_tags($data['telefone'] ?? 'Não informado');
    $frota    = strip_tags($data['tipoFrota'] ?? 'Não informado');
    $mensagem = strip_tags($data['mensagem'] ?? 'Sem mensagem');

    $emailsender      = "contato@mobicam.com.br"; // E-mail válido do domínio @mobicam
    $emaildestinatario = "contato@mobicam.com.br"; // Para onde o e-mail será enviado
    $assunto          = "Novo Orçamento via Site - " . $nome;
    $quebra_linha     = "\n"; // Padrão Linux Locaweb

    $headers = "MIME-Version: 1.1" . $quebra_linha;
    $headers .= "Content-type: text/plain; charset=utf-8" . $quebra_linha;
    $headers .= "From: " . $emailsender . $quebra_linha;
    $headers .= "Return-Path: " . $emailsender . $quebra_linha;
    $headers .= "Reply-To: " . $email; // Sem quebra de linha na última linha do header

    
    $corpo = "Solicitação de Orçamento - Mobicam" . $quebra_linha;
    $corpo .= "==================================" . $quebra_linha;
    $corpo .= "Nome: " . $nome . $quebra_linha;
    $corpo .= "Empresa: " . $empresa . $quebra_linha;
    $corpo .= "E-mail: " . $email . $quebra_linha;
    $corpo .= "Telefone: " . $telefone . $quebra_linha;
    $corpo .= "Frota: " . $frota . $quebra_linha;
    $corpo .= "==================================" . $quebra_linha;
    $corpo .= "Mensagem:" . $quebra_linha . $mensagem;

    $envio_sucesso = @mail($emaildestinatario, $assunto, $corpo, $headers, "-r" . $emailsender);

    if ($envio_sucesso) {
        echo json_encode([
            "status" => "sucesso",
            "message" => "Mensagem aceita pelo servidor Postfix.",
            "timestamp" => date('Y-m-d H:i:s')
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "status" => "erro",
            "message" => "Falha no disparo da função mail(). Verifique o php.ini."
        ]);
    }

} else {
    http_response_code(405);
    echo json_encode(["status" => "erro", "message" => "Método não permitido."]);
}
?>