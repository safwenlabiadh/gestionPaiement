import { Form, InputGroup, Row, Col } from 'react-bootstrap';

const CreateCoordinateurForm = ({ formData, handleChange }) => {
  return (
    <div className="coordinateur-form-section">
     

      <div className="bank-info-section mt-4">
        <h6 className="section-title mb-4 text-primary">
          <i className="bi bi-bank me-2"></i>
          Informations Bancaires
        </h6>
        
        <Row>
          <Col md={8}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                <i className="bi bi-credit-card-2-front me-1"></i>
                RIB
              </Form.Label>
              <InputGroup>
                <InputGroup.Text className="input-icon">
                  <i className="bi bi-file-earmark-binary"></i>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  name="rib"
                  className="modern-input"
                  value={formData.rib}
                  onChange={handleChange}
                  placeholder="20 caractères du RIB"
                  maxLength="20"
                  required
                />
              </InputGroup>
              <Form.Text className="text-muted">
                Format: 20 caractères sans espaces
              </Form.Text>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                <i className="bi bi-building me-1"></i>
                Banque
              </Form.Label>
              <InputGroup>
                <InputGroup.Text className="input-icon">
                  <i className="bi bi-bank2"></i>
                </InputGroup.Text>
                <Form.Select
                  name="banque"
                  className="modern-input"
                  value={formData.banque}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choisir la banque</option>
                  <option value="BMCE">BH</option>
                  <option value="Attijariwafa Bank">AttijariBank</option>
                  <option value="BMCI">STB</option>
                  <option value="Société Générale">ATB</option>
                  <option value="Crédit du Maroc">BNA</option>
                  <option value="CIH">UIB</option>
                  <option value="Banque Populaire">ZITOUNA</option>
                  <option value="Autre">Autre</option>
                </Form.Select>
              </InputGroup>
            </Form.Group>
          </Col>
        </Row>

        
        {formData.banque === "Autre" && (
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-pencil me-1"></i>
              Nom de la banque
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-building"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                name="banque_autre"
                className="modern-input"
                placeholder="Précisez le nom de votre banque"
              />
            </InputGroup>
          </Form.Group>
        )}
      </div>

       <h6 className="section-title mb-4 text-primary">
        <i className="bi bi-person-badge me-2"></i>
        Informations du Coordinateur
      </h6>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-credit-card me-1"></i>
              CIN
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-card-text"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                name="cin"
                className="modern-input"
                value={formData.cin}
                onChange={handleChange}
                placeholder="Numéro de CIN"
                required
              />
            </InputGroup>
            <Form.Text className="text-muted">
              Format: 8 chiffres 
            </Form.Text>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-briefcase me-1"></i>
              Fonction
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-person-gear"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                name="fonction"
                className="modern-input"
                value={formData.fonction}
                onChange={handleChange}
                placeholder="Ex: Coordinateur Pédagogique"
                required
              />
            </InputGroup>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-person me-1"></i>
              Nom
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-person-vcard"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                name="nom"
                className="modern-input"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Votre nom de famille"
                required
              />
            </InputGroup>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-person me-1"></i>
              Prénom
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-person-vcard"></i>
              </InputGroup.Text>
              <Form.Control
                type="text"
                name="prenom"
                className="modern-input"
                value={formData.prenom}
                onChange={handleChange}
                placeholder="Votre prénom"
                required
              />
            </InputGroup>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
};


export default CreateCoordinateurForm;
