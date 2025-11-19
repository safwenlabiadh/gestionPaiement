import { Row, Col, Form, InputGroup, Alert } from 'react-bootstrap';

const CreateFormateurForm = ({ formData, handleChange, errors }) => {
  return (
    <div className="formateur-form-section">

    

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
                  isInvalid={errors?.rib}
                />
              </InputGroup>
              <Form.Text className="text-muted">
                Format: 20 chiffres sans espaces
              </Form.Text>
              {errors?.rib && (
                <Form.Control.Feedback type="invalid">
                  {errors.rib}
                </Form.Control.Feedback>
              )}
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
                  isInvalid={errors?.banque}
                >
                  <option value="">Choisir la banque</option>
                  <option value="BMCE">ATB</option>
                  <option value="Attijariwafa Bank">AttijariBank</option>
                  <option value="BMCI">BNA</option>
                  <option value="Société Générale">UIB</option>
                  <option value="Crédit du Maroc">STB</option>
                  <option value="CIH">ZITOUNA</option>
                  <option value="Autre">Autre</option>
                </Form.Select>
              </InputGroup>
              {errors?.banque && (
                <Form.Control.Feedback type="invalid">
                  {errors.banque}
                </Form.Control.Feedback>
              )}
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
                isInvalid={errors?.banque_autre}
              />
            </InputGroup>
            {errors?.banque_autre && (
              <Form.Control.Feedback type="invalid">
                {errors.banque_autre}
              </Form.Control.Feedback>
            )}
          </Form.Group>
        )}
      </div>
        <h6 className="section-title mb-4 text-primary">
        <i className="bi bi-person-video3 me-2"></i>
        Informations Personnelles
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
                placeholder="12345678"
                isInvalid={errors?.cin}
              />
            </InputGroup>
            <Form.Text className="text-muted">
              Format: 8 chiffres
            </Form.Text>
            {errors?.cin && (
              <Form.Control.Feedback type="invalid">
                {errors.cin}
              </Form.Control.Feedback>
            )}
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="bi bi-award me-1"></i>
              Spécialité
            </Form.Label>
            <InputGroup>
              <InputGroup.Text className="input-icon">
                <i className="bi bi-mortarboard"></i>
              </InputGroup.Text>
              <Form.Select
                name="specialite"
                className="modern-input"
                value={formData.specialite}
                onChange={handleChange}
                isInvalid={errors?.specialite}
              >
                <option value="">Choisir votre spécialité</option>
                <option value="informatique">Informatique</option>
                <option value="gestion">Gestion & Management</option>
                <option value="langues">Langues</option>
                <option value="technique">Technique</option>
                <option value="commerce">Commerce & Marketing</option>
                <option value="rh">Ressources Humaines</option>
                <option value="autre">Autre spécialité</option>
              </Form.Select>
            </InputGroup>
            {errors?.specialite && (
              <Form.Control.Feedback type="invalid">
                {errors.specialite}
              </Form.Control.Feedback>
            )}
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
                isInvalid={errors?.nom}
              />
            </InputGroup>
            {errors?.nom && (
              <Form.Control.Feedback type="invalid">
                {errors.nom}
              </Form.Control.Feedback>
            )}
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
                isInvalid={errors?.prenom}
              />
            </InputGroup>
            {errors?.prenom && (
              <Form.Control.Feedback type="invalid">
                {errors.prenom}
              </Form.Control.Feedback>
            )}
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
         
        </Col>
      </Row>
    </div>
  );
};

export default CreateFormateurForm;